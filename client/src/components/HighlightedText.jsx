import { splitTextByKeywords } from "../utils/splitTextByKeywords";

export default function HighlightedText({ text, keywords }) {
  const parts = splitTextByKeywords(text, keywords);

  return parts.map((part, index) =>
    part.isMatch ? (
      <mark key={`${part.text}-${index}`} className="keyword-highlight">
        {part.text}
      </mark>
    ) : (
      <span key={`${part.text}-${index}`}>{part.text}</span>
    ),
  );
}
