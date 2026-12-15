import HeadingAppBar from "../components/HeadingAppBar";
import SearchDB from "../components/SearchDB";
import SearchTMDB from "../components/SearchTMDB";

export default function SearchPage() {

  return (
    <div className="Searchpage"> 
      <HeadingAppBar />
      <h1>Search Results</h1>
      <SearchDB />
      <SearchTMDB />
    </div>
  ) 
}