import CopyLinkButton from "./CopyLinkButton";
import HighlightedText from "./HighlightedText";
import ReadMoreLink from "./ReadMoreLink";
import TripCoverPhoto from "./TripCoverPhoto";
import TripTagList from "./TripTagList";
import TripThumbnailList from "./TripThumbnailList";
import TripTitle from "./TripTitle";
import { truncateDescription } from "../utils/truncateDescription";

export default function TripCard({ trip, keywords, onTagSelect, onPhotoOpen }) {
  const coverPhotoUrl = trip.photos[0];
  const thumbnailUrls = trip.photos.slice(1, 4);
  const shortDescription = truncateDescription(trip.description, keywords);

  function openCoverPhoto() {
    onPhotoOpen(trip, 0);
  }

  function openThumbnail(thumbnailIndex) {
    onPhotoOpen(trip, thumbnailIndex + 1);
  }

  return (
    <article className="trip-card">
      <TripCoverPhoto src={coverPhotoUrl} alt={trip.title} onSelect={openCoverPhoto} />
      <div className="trip-card__content">
        <TripTitle title={trip.title} url={trip.url} keywords={keywords} />
        <p className="trip-card__description">
          <HighlightedText text={shortDescription} keywords={keywords} />
        </p>
        <ReadMoreLink url={trip.url} />
        <TripTagList tags={trip.tags} onTagSelect={onTagSelect} />
        <TripThumbnailList
          photos={thumbnailUrls}
          title={trip.title}
          onPhotoSelect={openThumbnail}
        />
      </div>
      <CopyLinkButton url={trip.url} />
    </article>
  );
}
