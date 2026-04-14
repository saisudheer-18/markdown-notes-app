import { db } from "../db/db.js";

export const getAllNotes = async () => {
  const [rows] = await db.query("SELECT * FROM notes ORDER BY updated_at DESC");
  return rows;
};

export const getNoteById = async (id) => {
  const [rows] = await db.query("SELECT * FROM notes WHERE id = ?", [id]);
  return rows[0];
};

export const createNote = async (title, content) => {
  const [result] = await db.query(
    "INSERT INTO notes (title, content) VALUES (?, ?)",
    [title, content]
  );
  return result.insertId;
};

export const updateNote = async (id, title, content) => {
  await db.query(
    "UPDATE notes SET title = ?, content = ? WHERE id = ?",
    [title, content, id]
  );
};

export const deleteNote = async (id) => {
  await db.query("DELETE FROM notes WHERE id = ?", [id]);
};