
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {
  getWatchlist,
  removeFromWatchlist,
} from "../utils/watchlist";
import ItemCard from "./ItemCard";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w342";
const IMAGE_PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='342' height='513'%3E%3Crect width='100%25' height='100%25' fill='%23ddd'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' fill='%23666'%3ENo poster%3C/text%3E%3C/svg%3E";

function getTitle(item) {
  return item.title || item.name || "Untitled";
}

function getDate(item) {
  return item.release_date || item.first_air_date || "";
}

export default function Watchlist() {
  const navigate = useNavigate();
  const [items, setItems] = useState(getWatchlist);

  useEffect(() => {
    const updateWatchlist = () => setItems(getWatchlist());
    window.addEventListener("mediawatch-watchlist-updated", updateWatchlist);
    return () =>
      window.removeEventListener(
        "mediawatch-watchlist-updated",
        updateWatchlist,
      );
  }, []);

  if (!items.length) {
    return <Typography>Your watchlist is empty.</Typography>;
  }

  return (
    <Stack spacing={2}>
      {items.map((item) => (
        <ItemCard
          key={`${item.media_type}-${item.id}`}
          title={getTitle(item)}
          date={getDate(item)}
          description={item.overview}
          rating={(item.vote_average || 0) / 2}
          ratingLabel={(item.vote_average || 0).toFixed(1)}
          imageUrl={
            item.poster_path
              ? `${IMAGE_BASE_URL}${item.poster_path}`
              : IMAGE_PLACEHOLDER
          }
          imageAlt={`${getTitle(item)} poster`}
          onOpen={() =>
            navigate(`/details/${item.media_type}/${item.id}`)
          }
          imageAction={
            <Button
              fullWidth
              variant="contained"
              size="small"
              onClick={() => {
                removeFromWatchlist(item);
                setItems(getWatchlist());
              }}
            >
              Remove
            </Button>
          }
        />
      ))}
    </Stack>
  );
}