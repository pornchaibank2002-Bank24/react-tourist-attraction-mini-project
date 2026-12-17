import { useState } from "react";
import PageHeader from "./components/PageHeader";
import SearchBar from "./components/SearchBar";
import TripList from "./components/TripList";
import { useTripSearch } from "./hooks/useTripSearch";

function App() {
  const [keyword, setKeyword] = useState("");
  const { trips, isLoading, errorMessage } = useTripSearch(keyword);

  function handleKeywordChange(nextKeyword) {
    setKeyword(nextKeyword);
  }

  return (
    <main className="page">
      <PageHeader />
      <SearchBar keyword={keyword} onKeywordChange={handleKeywordChange} />
      <TripList
        trips={trips}
        isLoading={isLoading}
        errorMessage={errorMessage}
        onTagSelect={handleKeywordChange}
      />
    </main>
  );
}

export default App;
