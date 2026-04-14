import React, { useEffect, useState } from "react";
import Editor from "../components/Editor";
import Preview from "../components/Preview";
import NotesList from "../components/NotesList";
import useDebounce from "../hooks/useDebounce";
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote
} from "../services/api";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [current, setCurrent] = useState(null);
  const [text, setText] = useState("");

  const debouncedText = useDebounce(text, 800);

  const fetchNotes = async () => {
    try {
      const res = await getNotes();
      const notesData = res.data?.data || res.data;
      setNotes(Array.isArray(notesData) ? notesData : []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleSelect = (note) => {
    setCurrent(note);
    setText(note.content || "");
  };

  const handleNew = () => {
    setCurrent(null);
    setText("");
  };

  const handleSave = async () => {
    try {
      if (!text.trim()) return;

      const title = text.split("\n")[0] || "Untitled";

      if (current) {
        await updateNote(current.id, { title, content: text });
      } else {
        await createNote({ title, content: text });
      }

      await fetchNotes();
      setText("");
      setCurrent(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    await deleteNote(id);
    await fetchNotes();

    if (current && current.id === id) {
      setCurrent(null);
      setText("");
    }
  };

  useEffect(() => {
    const autoSave = async () => {
      if (!current) return;
      if (!debouncedText.trim()) return;

      const title = debouncedText.split("\n")[0] || "Untitled";

      await updateNote(current.id, {
        title,
        content: debouncedText
      });
    };

    autoSave();
  }, [debouncedText]);

  return (
    <div className="container">
      <div className="sidebar">
        <button onClick={handleNew}>+ New Note</button>

        <NotesList
          notes={notes}
          onSelect={handleSelect}
          onDelete={handleDelete}
          currentId={current?.id}
        />
      </div>

      <div className="main">
        <div className="editor-section">
          <Editor value={text} onChange={setText} />
          <button onClick={handleSave}>Save</button>
        </div>

        <div className="preview-section">
          <Preview content={text} />
        </div>
      </div>
    </div>
  );
}