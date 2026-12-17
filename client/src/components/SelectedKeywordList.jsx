export default function SelectedKeywordList({ keywords, onRemoveKeyword }) {
  if (keywords.length === 0) {
    return null;
  }

  return (
    <ul className="selected-keyword-list">
      {keywords.map((keyword) => (
        <li className="selected-keyword" key={keyword}>
          <span>{keyword}</span>
          <button
            className="selected-keyword__remove"
            type="button"
            aria-label={`ลบคำค้น ${keyword}`}
            onClick={() => onRemoveKeyword(keyword)}
          >
            ×
          </button>
        </li>
      ))}
    </ul>
  );
}
