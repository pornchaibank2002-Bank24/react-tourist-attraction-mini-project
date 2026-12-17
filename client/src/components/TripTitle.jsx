import ExternalLink from "./ExternalLink";

export default function TripTitle({ title, url }) {
  return (
    <h2 className="trip-card__title">
      <ExternalLink className="trip-card__title-link" url={url}>
        {title}
      </ExternalLink>
    </h2>
  );
}
