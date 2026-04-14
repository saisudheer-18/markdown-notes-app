import axios from "axios";
import config from "../config";

const API = axios.create({
  baseURL: config.API_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

// 🔹 Get all notes
export const getNotes = async () => {
  try {
    return await API.get("/notes");
  } catch (error) {
    console.error("Error fetching notes:", error);
    throw error;
  }
};

// 🔹 Create note
export const createNote = async (data) => {
  try {
    return await API.post("/notes", data);
  } catch (error) {
    console.error("Error creating note:", error);
    throw error;
  }
};

// 🔹 Update note
export const updateNote = async (id, data) => {
  try {
    return await API.put(`/notes/${id}`, data);
  } catch (error) {
    console.error("Error updating note:", error);
    throw error;
  }
};

// 🔹 Delete note
export const deleteNote = async (id) => {
  try {
    return await API.delete(`/notes/${id}`);
  } catch (error) {
    console.error("Error deleting note:", error);
    throw error;
  }
};