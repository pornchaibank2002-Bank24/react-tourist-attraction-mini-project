function readText(value) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim();
}

function readId(value) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }

  return readText(value);
}

function isWebUrl(value) {
  return value.startsWith("https://") || value.startsWith("http://");
}

function readUniqueTexts(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  const texts = [];

  for (const item of value) {
    const text = readText(item);

    if (text && !texts.includes(text)) {
      texts.push(text);
    }
  }

  return texts;
}

function toValidTrip(trip) {
  if (!trip || typeof trip !== "object") {
    return null;
  }

  const eid = readId(trip.eid);
  const title = readText(trip.title);
  const url = readText(trip.url);
  const description = typeof trip.description === "string" ? trip.description.trim() : "";
  const photos = readUniqueTexts(trip.photos).filter(isWebUrl);
  const tags = readUniqueTexts(trip.tags);

  if (!eid || !title || !isWebUrl(url) || photos.length === 0) {
    return null;
  }

  return { eid, title, url, description, photos, tags };
}

export function validateTrips(tripList) {
  if (!Array.isArray(tripList)) {
    throw new Error("ข้อมูลสถานที่ท่องเที่ยวไม่ถูกต้อง");
  }

  const validTrips = [];
  const seenIds = new Set();

  for (const trip of tripList) {
    const validTrip = toValidTrip(trip);

    if (!validTrip || seenIds.has(validTrip.eid)) {
      continue;
    }

    seenIds.add(validTrip.eid);
    validTrips.push(validTrip);
  }

  return validTrips;
}
