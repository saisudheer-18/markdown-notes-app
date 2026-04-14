export default function NoteItem({ note, onSelect, onDelete, isActive }) {
  return (
    <div
      className={`note-item ${isActive ? "active" : ""}`}
      onClick={() => onSelect(note)}
    >
      <span className="note-title">
        {note.title || "Untitled"}
      </span>

      <button
        className="delete-btn"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(note.id);
        }}
      >
        Delete
      </button>
    </div>
  );
}