import ExternalLink from "./ExternalLink";
import HighlightedText from "./HighlightedText";

export default function TripTitle({ title, url, keywords }) {
  return (
    <h2 className="trip-card__title">
      <ExternalLink className="trip-card__title-link" url={url}>
        <HighlightedText text={title} keywords={keywords} />
      </ExternalLink>
    </h2>
  );
}
