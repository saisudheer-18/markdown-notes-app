import NoteItem from "./NoteItem";

export default function NotesList({ notes, onSelect, onDelete, currentId }) {
  return (
    <div>
      <h3>Notes</h3>

      {notes.length === 0 ? (
        <p>No notes yet</p>
      ) : (
        notes.map((note) => (
          <NoteItem
            key={note.id}
            note={note}
            onSelect={onSelect}
            onDelete={onDelete}
            isActive={note.id === currentId}
          />
        ))
      )}
    </div>
  );
}