export default function SearchResultCount({ count }) {
  return (
    <p className="search-result-count" aria-live="polite">
      พบ {count} ที่เที่ยว
    </p>
  );
}
