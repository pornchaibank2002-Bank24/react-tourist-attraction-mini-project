const DESCRIPTION_CHARACTER_LIMIT = 100;
const ELLIPSIS = " ...";

export function truncateDescription(description) {
  const singleLineDescription = description.replace(/\s+/g, " ").trim();

  if (singleLineDescription.length <= DESCRIPTION_CHARACTER_LIMIT) {
    return singleLineDescription;
  }

  const visibleLength = DESCRIPTION_CHARACTER_LIMIT - ELLIPSIS.length;
  return `${singleLineDescription.slice(0, visibleLength).trimEnd()}${ELLIPSIS}`;
}
