import { useState } from "react";
import ClearSearchButton from "./components/ClearSearchButton";
import PageHeader from "./components/PageHeader";
import PhotoViewer from "./components/PhotoViewer";
import SearchBar from "./components/SearchBar";
import SearchResultCount from "./components/SearchResultCount";
import SelectedKeywordList from "./components/SelectedKeywordList";
import TripList from "./components/TripList";
import { useTripSearch } from "./hooks/useTripSearch";
import { addSelectedKeyword, collectSearchKeywords } from "./utils/searchKeywords";

function App() {
  const [typedKeyword, setTypedKeyword] = useState("");
  const [selectedKeywords, setSelectedKeywords] = useState([]);
  const [openedPhoto, setOpenedPhoto] = useState(null);
  const keywords = collectSearchKeywords(typedKeyword, selectedKeywords);
  const { trips, isLoading, errorMessage } = useTripSearch(keywords.join(" "));
  const hasSearch = typedKeyword.trim() !== "" || selectedKeywords.length > 0;

  function handleKeywordChange(nextKeyword) {
    setTypedKeyword(nextKeyword);
  }

  function selectKeyword(tag) {
    setSelectedKeywords((currentKeywords) => addSelectedKeyword(currentKeywords, tag));
  }

  function removeSelectedKeyword(keyword) {
    setSelectedKeywords((currentKeywords) =>
      currentKeywords.filter((currentKeyword) => currentKeyword !== keyword),
    );
  }

  function clearSearch() {
    setTypedKeyword("");
    setSelectedKeywords([]);
  }

  function openTripPhoto(trip, photoIndex) {
    if (trip.photos.length === 0) {
      return;
    }

    setOpenedPhoto({
      tripId: trip.eid,
      title: trip.title,
      photos: trip.photos,
      photoIndex,
    });
  }

  function closePhotoViewer() {
    setOpenedPhoto(null);
  }

  return (
    <main className="page">
      <PageHeader />
      <SearchBar keyword={typedKeyword} onKeywordChange={handleKeywordChange} />
      <SelectedKeywordList keywords={selectedKeywords} onRemoveKeyword={removeSelectedKeyword} />
      {hasSearch ? <ClearSearchButton onClearSearch={clearSearch} /> : null}
      {!errorMessage && trips.length > 0 ? <SearchResultCount count={trips.length} /> : null}
      <TripList
        trips={trips}
        keywords={keywords}
        isLoading={isLoading}
        errorMessage={errorMessage}
        onTagSelect={selectKeyword}
        onPhotoOpen={openTripPhoto}
      />
      {openedPhoto ? (
        <PhotoViewer
          key={`${openedPhoto.tripId}-${openedPhoto.photoIndex}`}
          photos={openedPhoto.photos}
          initialPhotoIndex={openedPhoto.photoIndex}
          title={openedPhoto.title}
          onClose={closePhotoViewer}
        />
      ) : null}
    </main>
  );
}

export default App;
