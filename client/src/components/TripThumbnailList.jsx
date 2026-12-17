export default function TripThumbnailList({ photos, title, onPhotoSelect }) {
  return (
    <ul className="trip-thumbnail-list">
      {photos.map((photoUrl, index) => (
        <li key={`${photoUrl}-${index}`}>
          <button
            className="trip-thumbnail-list__button"
            type="button"
            aria-label={`ดูรูปขนาดใหญ่ของ ${title}`}
            onClick={() => onPhotoSelect(index)}
          >
            <img className="trip-thumbnail-list__photo" src={photoUrl} alt="" />
          </button>
        </li>
      ))}
    </ul>
  );
}
