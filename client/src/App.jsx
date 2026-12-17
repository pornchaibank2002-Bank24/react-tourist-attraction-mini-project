import { useState } from "react";
import PageHeader from "./components/PageHeader";
import SearchBar from "./components/SearchBar";
import TripList from "./components/TripList";
import { useTripSearch } from "./hooks/useTripSearch";
import { appendKeyword } from "./utils/appendKeyword";

function App() {
  const [keyword, setKeyword] = useState("");
  const { trips, isLoading, errorMessage } = useTripSearch(keyword);

  function handleKeywordChange(nextKeyword) {
    setKeyword(nextKeyword);
  }

  function handleTagSelect(tag) {
    setKeyword((currentKeyword) => appendKeyword(currentKeyword, tag));
  }

  return (
    <main className="page">
      <PageHeader />
      <SearchBar keyword={keyword} onKeywordChange={handleKeywordChange} />
      <TripList
        trips={trips}
        isLoading={isLoading}
        errorMessage={errorMessage}
        onTagSelect={handleTagSelect}
      />
    </main>
  );
}

export default App;
