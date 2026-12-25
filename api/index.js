import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

let tableReady;
async function ensureTable() {
  if (!tableReady) {
    tableReady = env.DB.prepare(`CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      done INTEGER NOT NULL DEFAULT 0
    )`).run();
  }
  await tableReady;
}

app.get("/api/items", async (req, res) => {
  await ensureTable();
  const { results } = await env.DB.prepare("SELECT * FROM items ORDER BY id").all();
  res.json(results);
});

app.post("/api/items", async (req, res) => {
  await ensureTable();
  const title = (req.body?.title ?? "").trim();
  if (title === "") {
    res.status(400).json({ error: "กรุณากรอกชื่อการบ้าน" });
    return;
  }
  const item = await env.DB.prepare("INSERT INTO items (title, done) VALUES (?, 0) RETURNING *")
    .bind(title)
    .first();
  res.status(201).json(item);
});

app.put("/api/items/:id", async (req, res) => {
  await ensureTable();
  const id = Number(req.params.id);
  const current = await env.DB.prepare("SELECT * FROM items WHERE id = ?").bind(id).first();
  if (!current) {
    res.status(404).json({ error: "ไม่พบรายการ" });
    return;
  }
  const title = typeof req.body?.title === "string" && req.body.title.trim() !== ""
    ? req.body.title.trim()
    : current.title;
  const done = typeof req.body?.done === "boolean" ? (req.body.done ? 1 : 0) : current.done;
  const item = await env.DB.prepare("UPDATE items SET title = ?, done = ? WHERE id = ? RETURNING *")
    .bind(title, done, id)
    .first();
  res.json(item);
});

app.delete("/api/items/:id", async (req, res) => {
  await ensureTable();
  const id = Number(req.params.id);
  const result = await env.DB.prepare("DELETE FROM items WHERE id = ?").bind(id).run();
  if (result.meta.changes === 0) {
    res.status(404).json({ error: "ไม่พบรายการ" });
    return;
  }
  res.status(204).end();
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
