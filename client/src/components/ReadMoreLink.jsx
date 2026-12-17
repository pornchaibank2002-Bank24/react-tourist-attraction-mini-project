import ExternalLink from "./ExternalLink";

export default function ReadMoreLink({ url }) {
  return (
    <ExternalLink className="read-more-link" url={url}>
      อ่านต่อ
    </ExternalLink>
  );
}
