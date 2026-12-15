import HeadingAppBar from "../components/HeadingAppBar";
import SearchDB from "../components/SearchDB";
import SearchTMDB from "../components/SearchTMDB";

export default function SearchPage() {

  return (
    <div className="Searchpage"> 
      <HeadingAppBar />
      <SearchDB />
      <SearchTMDB />
    </div>
  ) 
}