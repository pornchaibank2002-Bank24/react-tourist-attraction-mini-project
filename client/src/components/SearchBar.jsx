export default function SearchBar({ keyword, onKeywordChange }) {
  function handleInputChange(event) {
    onKeywordChange(event.target.value);
  }

  return (
    <section className="search-bar">
      <label className="search-bar__label" htmlFor="trip-keyword">
        ค้นหาที่เที่ยว
      </label>
      <input
        id="trip-keyword"
        className="search-bar__input"
        type="text"
        value={keyword}
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
        onChange={handleInputChange}
      />
    </section>
  );
}
