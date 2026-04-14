import ReactMarkdown from "react-markdown";

export default function Preview({ content }) {
  return (
    <div className="preview">
      {content ? (
        <ReactMarkdown>{content}</ReactMarkdown>
      ) : (
        <p style={{ color: "#888" }}>Preview will appear here...</p>
      )}
    </div>
  );
}