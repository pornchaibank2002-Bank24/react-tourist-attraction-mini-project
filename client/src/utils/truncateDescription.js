const DESCRIPTION_CHARACTER_LIMIT = 100;
const ELLIPSIS = " ...";
const LEAD_BEFORE_MATCH = 18;

function findEarliestKeyword(text, keywords) {
  const lowerText = text.toLowerCase();
  let earliestKeyword = null;

  for (const keyword of keywords) {
    const trimmedKeyword = keyword.trim();

    if (!trimmedKeyword) {
      continue;
    }

    const index = lowerText.indexOf(trimmedKeyword.toLowerCase());

    if (index === -1) {
      continue;
    }

    if (!earliestKeyword || index < earliestKeyword.index) {
      earliestKeyword = { index, length: trimmedKeyword.length };
    }
  }

  return earliestKeyword;
}

export function truncateDescription(description, keywords = []) {
  const singleLineDescription = description.replace(/\s+/g, " ").trim();

  if (singleLineDescription.length <= DESCRIPTION_CHARACTER_LIMIT) {
    return singleLineDescription;
  }

  const openingLength = DESCRIPTION_CHARACTER_LIMIT - ELLIPSIS.length;
  const match = findEarliestKeyword(singleLineDescription, keywords);

  if (!match || match.index + match.length <= openingLength) {
    return `${singleLineDescription.slice(0, openingLength).trimEnd()}${ELLIPSIS}`;
  }

  const room = DESCRIPTION_CHARACTER_LIMIT - ELLIPSIS.length * 2;
  let start = Math.max(0, match.index - LEAD_BEFORE_MATCH);
  let end = Math.min(singleLineDescription.length, start + room);

  if (end < match.index + match.length) {
    end = Math.min(singleLineDescription.length, match.index + match.length);
    start = Math.max(0, end - room);
  }

  const snippet = singleLineDescription.slice(start, end).trim();
  const prefix = start > 0 ? ELLIPSIS : "";
  const suffix = end < singleLineDescription.length ? ELLIPSIS : "";

  return `${prefix}${snippet}${suffix}`;
}
