import * as Note from "../models/noteModel.js";
import { success, error } from "../utils/responseHandler.js";

// 🔹 GET ALL
export const getNotes = async (req, res) => {
  try {
    const notes = await Note.getAllNotes();
    success(res, notes);
  } catch (err) {
    error(res, err.message);
  }
};

// 🔹 GET ONE
export const getNote = async (req, res) => {
  try {
    const note = await Note.getNoteById(req.params.id);
    if (!note) return error(res, "Note not found", 404);
    success(res, note);
  } catch (err) {
    error(res, err.message);
  }
};

// 🔹 CREATE (FIXED)
export const create = async (req, res) => {
  try {
    const { title, content } = req.body;

    const id = await Note.createNote(title, content);

    // 🔥 RETURN FULL DATA
    success(res, { id, title, content }, 201);
  } catch (err) {
    error(res, err.message);
  }
};

// 🔹 UPDATE (FIXED)
export const update = async (req, res) => {
  try {
    const { title, content } = req.body;

    await Note.updateNote(req.params.id, title, content);

    success(res, {
      id: req.params.id,
      title,
      content
    });
  } catch (err) {
    error(res, err.message);
  }
};

// 🔹 DELETE
export const remove = async (req, res) => {
  try {
    await Note.deleteNote(req.params.id);
    success(res, "Deleted");
  } catch (err) {
    error(res, err.message);
  }
};