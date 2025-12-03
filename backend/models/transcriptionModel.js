import sqlite3 from "sqlite3";
import { open } from "sqlite";

let db;

async function initDB() {
  db = await open({
    filename: "./database/transcripts.db",
    driver: sqlite3.Database,
  });
  await db.exec(
    "CREATE TABLE IF NOT EXISTS transcripts (id INTEGER PRIMARY KEY AUTOINCREMENT, filename TEXT, text TEXT, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)"
  );
}

initDB();

export async function saveTranscription(filename, text) {
  await db.run("INSERT INTO transcripts (filename, text) VALUES (?, ?)", [
    filename,
    text,
  ]);
}

export async function getAllTranscriptions() {
  return await db.all("SELECT * FROM transcripts ORDER BY created_at DESC");
}
