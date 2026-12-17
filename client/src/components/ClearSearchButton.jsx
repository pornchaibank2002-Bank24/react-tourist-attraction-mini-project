export default function ClearSearchButton({ onClearSearch }) {
  return (
    <button className="clear-search-button" type="button" onClick={onClearSearch}>
      ล้างคำค้น
    </button>
  );
}
