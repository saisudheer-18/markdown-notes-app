import ReactMarkdown from "react-markdown";

/**
 * Converts markdown text into React component
 * Keeps parsing logic separate from UI
 */
export const renderMarkdown = (content) => {
  return <ReactMarkdown>{content}</ReactMarkdown>;
};