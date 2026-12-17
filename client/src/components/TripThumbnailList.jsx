export default function TripThumbnailList({ photos, title }) {
  return (
    <ul className="trip-thumbnail-list">
      {photos.map((photoUrl, index) => (
        <li key={`${photoUrl}-${index}`}>
          <img
            className="trip-thumbnail-list__photo"
            src={photoUrl}
            alt={`${title} ${index + 1}`}
          />
        </li>
      ))}
    </ul>
  );
}
