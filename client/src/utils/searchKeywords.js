export function addSelectedKeyword(selectedKeywords, nextKeyword) {
  if (selectedKeywords.includes(nextKeyword)) {
    return selectedKeywords;
  }

  return [...selectedKeywords, nextKeyword];
}

export function collectSearchKeywords(typedKeyword, selectedKeywords) {
  const typedWords = typedKeyword.trim().split(/\s+/).filter(Boolean);
  const keywords = [];

  for (const keyword of [...typedWords, ...selectedKeywords]) {
    if (!keywords.includes(keyword)) {
      keywords.push(keyword);
    }
  }

  return keywords;
}
