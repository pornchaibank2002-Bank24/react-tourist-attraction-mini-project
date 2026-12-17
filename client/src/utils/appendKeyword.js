export function appendKeyword(currentKeyword, nextTag) {
  const keywords = currentKeyword.trim().split(/\s+/).filter(Boolean);
  const alreadyHasTag = keywords.includes(nextTag);

  if (alreadyHasTag) {
    return currentKeyword;
  }

  if (keywords.length === 0) {
    return nextTag;
  }

  return `${currentKeyword.trim()} ${nextTag}`;
}
