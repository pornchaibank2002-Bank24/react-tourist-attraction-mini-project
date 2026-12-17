export default function TripCoverPhoto({ src, alt, onSelect }) {
  return (
    <button
      className="trip-cover-photo-button"
      type="button"
      aria-label={`ดูรูปขนาดใหญ่ของ ${alt}`}
      onClick={onSelect}
    >
      <img className="trip-cover-photo" src={src} alt="" />
    </button>
  );
}
