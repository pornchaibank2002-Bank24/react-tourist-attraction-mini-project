function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function splitTextByKeywords(text, keywords) {
  const uniqueKeywords = [];

  for (const keyword of keywords) {
    const trimmedKeyword = keyword.trim();

    if (trimmedKeyword && !uniqueKeywords.includes(trimmedKeyword)) {
      uniqueKeywords.push(trimmedKeyword);
    }
  }

  if (uniqueKeywords.length === 0 || text === "") {
    return [{ text, isMatch: false }];
  }

  const orderedKeywords = [...uniqueKeywords].sort(
    (leftKeyword, rightKeyword) => rightKeyword.length - leftKeyword.length,
  );
  const pattern = orderedKeywords.map(escapeRegExp).join("|");
  const matcher = new RegExp(`(${pattern})`, "ig");
  const parts = text.split(matcher).filter((part) => part !== "");

  return parts.map((part) => ({
    text: part,
    isMatch: orderedKeywords.some(
      (keyword) => part.toLowerCase() === keyword.toLowerCase(),
    ),
  }));
}
