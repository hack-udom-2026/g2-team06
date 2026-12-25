CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  done INTEGER NOT NULL DEFAULT 0
);

INSERT INTO items (title, done) VALUES
  ("ทำรายงานประวัติศาสตร์", 0),
  ("อ่านหนังสือภาษาอังกฤษ บทที่ 2", 0),
  ("ทำแบบฝึกหัดสุขศึกษา", 0),
  ("ทำรายงานศิลปะ", 0),
  ("เขียนบันทึกการอ่านภาษาไทย", 0),
  ("ทำแบบทดสอบคณิตศาสตร์ บทที่ 5", 0);
