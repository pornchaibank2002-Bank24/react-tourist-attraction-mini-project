import CopyLinkButton from "./CopyLinkButton";
import ReadMoreLink from "./ReadMoreLink";
import TripCoverPhoto from "./TripCoverPhoto";
import TripTagList from "./TripTagList";
import TripThumbnailList from "./TripThumbnailList";
import TripTitle from "./TripTitle";
import { truncateDescription } from "../utils/truncateDescription";

export default function TripCard({ trip, onTagSelect }) {
  const coverPhotoUrl = trip.photos[0];
  const thumbnailUrls = trip.photos.slice(1, 4);
  const shortDescription = truncateDescription(trip.description);

  return (
    <article className="trip-card">
      <TripCoverPhoto src={coverPhotoUrl} alt={trip.title} />
      <div className="trip-card__content">
        <TripTitle title={trip.title} url={trip.url} />
        <p className="trip-card__description">{shortDescription}</p>
        <ReadMoreLink url={trip.url} />
        <TripTagList tags={trip.tags} onTagSelect={onTagSelect} />
        <TripThumbnailList photos={thumbnailUrls} title={trip.title} />
      </div>
      <CopyLinkButton url={trip.url} />
    </article>
  );
}
