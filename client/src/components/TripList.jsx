import TripCard from "./TripCard";

export default function TripList({
  trips,
  keywords,
  isLoading,
  errorMessage,
  onTagSelect,
  onPhotoOpen,
}) {
  if (isLoading && trips.length === 0) {
    return <p className="trip-list__status">กำลังค้นหาที่เที่ยว ...</p>;
  }

  if (errorMessage) {
    return <p className="trip-list__status trip-list__status--error">{errorMessage}</p>;
  }

  if (!isLoading && trips.length === 0) {
    return <p className="trip-list__status">ไม่พบสถานที่ท่องเที่ยว</p>;
  }

  return (
    <section className="trip-list">
      {trips.map((trip) => (
        <TripCard
          key={trip.eid}
          trip={trip}
          keywords={keywords}
          onTagSelect={onTagSelect}
          onPhotoOpen={onPhotoOpen}
        />
      ))}
    </section>
  );
}
