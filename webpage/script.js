// JavaScript: สิ่งที่เกิดขึ้นตอนกด

const input = document.getElementById("homework-input");
const button = document.getElementById("add-button");
const list = document.getElementById("homework-list");

async function loadItems() {
  const response = await fetch("/api/items");
  const items = await response.json();
  list.innerHTML = "";
  for (const item of items) {
    const li = document.createElement("li");
    li.dataset.id = item.id;
    const name = document.createElement("span");
    name.textContent = item.title;
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "ลบ";
    li.append(name, " ", deleteButton);
    list.appendChild(li);
  }
}

button.addEventListener("click", async () => {
  const title = input.value.trim();
  if (title === "") return;
  const response = await fetch("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (response.ok) {
    input.value = "";
    await loadItems();
  }
});

list.addEventListener("click", async (event) => {
  const item = event.target.closest("li");
  if (!item) return;
  const id = item.dataset.id;
  if (event.target.tagName === "BUTTON") {
    await fetch(`/api/items/${id}`, { method: "DELETE" });
    await loadItems();
    return;
  }
  const name = item.querySelector("span");
  const newTitle = prompt("แก้ชื่อการบ้าน", name.textContent);
  if (newTitle === null || newTitle.trim() === "") return;
  await fetch(`/api/items/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: newTitle.trim() }),
  });
  await loadItems();
});

loadItems();
