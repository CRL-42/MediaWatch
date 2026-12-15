import HeadingAppBar from "../components/HeadingAppBar";
import Watchlist from "../components/Watchlist";

export default function WatchlistPage() {

  return (
    <div className="Watchlistpage"> 
      <HeadingAppBar />
      <h1>Watchlist</h1>
      <Watchlist />
    </div>
  ) 
}