
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {
  getWatchlist,
  removeFromWatchlist,
} from "../utils/watchlist";
import ItemCard from "./ItemCard";
import { useUserContext } from "../context/UserContext";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w342";

function getTitle(item) {
  return item.title || item.name || "Untitled";
}

function getDate(item) {
  return item.release_date || item.first_air_date || "";
}

export default function Watchlist() {
  const navigate = useNavigate();
  const { currentUser } = useUserContext();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const updateWatchlist = async () => {
      try {
        const watchlist = await getWatchlist(currentUser.id);
        if (!ignore) {
          setItems(watchlist);
          setError("");
        }
      } catch (requestError) {
        if (!ignore) {
          setError(requestError.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    window.addEventListener("mediawatch-watchlist-updated", updateWatchlist);
    updateWatchlist();

    return () => {
      ignore = true;
      window.removeEventListener(
        "mediawatch-watchlist-updated",
        updateWatchlist,
      );
    };
  }, [currentUser.id]);

  if (loading) {
    return (
      <Stack alignItems="center" sx={{ py: 4 }}>
        <CircularProgress />
      </Stack>
    );
  }

  if (error) {
    return <Typography color="error">{error}</Typography>;
  }

  const visibleItems = items.filter((item) => Boolean(item.poster_path));

  if (!visibleItems.length) {
    return <Typography>Your watchlist is empty.</Typography>;
  }

  return (
    <Stack spacing={2}>
      {visibleItems.map((item) => (
        <ItemCard
          key={`${item.media_type}-${item.ext_id}`}
          title={getTitle(item)}
          date={getDate(item)}
          description={item.overview}
          rating={(item.vote_average || 0) / 2}
          ratingLabel={(item.vote_average || 0).toFixed(1)}
          imageUrl={`${IMAGE_BASE_URL}${item.poster_path}`}
          imageAlt={`${getTitle(item)} poster`}
          onOpen={() =>
            navigate(`/details/${item.media_type}/${item.ext_id}`)
          }
          imageAction={
            <Button
              fullWidth
              variant="contained"
              size="small"
              onClick={async () => {
                try {
                  await removeFromWatchlist(item, currentUser.id);
                  setItems(await getWatchlist(currentUser.id));
                  setError("");
                } catch (requestError) {
                  setError(requestError.message);
                }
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