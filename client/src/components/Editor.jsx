export default function Editor({ value, onChange }) {
  return (
    <textarea
      className="editor-textarea"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Write your markdown here..."
    />
  );
}