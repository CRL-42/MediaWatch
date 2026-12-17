
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useData } from "../hooks/useData";
import { addToWatchlist, getWatchlist } from "../utils/watchlist";
import ItemCard from "./ItemCard";
import { useUserContext } from "../context/UserContext";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w342";

export default function SearchDB() {
  const { currentUser } = useUserContext();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get("q")?.trim() || "";
  const [watchlistIds, setWatchlistIds] = useState(new Set());
  const [watchlistError, setWatchlistError] = useState("");
  const [watchlistLoading, setWatchlistLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    const updateWatchlistIds = async () => {
      try {
        const items = await getWatchlist(currentUser.id);
        if (!ignore) {
          setWatchlistIds(
            new Set(
              items.map(
                (item) => `${item.media_type}-${item.ext_id}`,
              ),
            ),
          );
          setWatchlistError("");
          setWatchlistLoading(false);
        }
      } catch (requestError) {
        if (!ignore) {
          setWatchlistError(requestError.message);
          setWatchlistLoading(false);
        }
      }
    };

    window.addEventListener(
      "mediawatch-watchlist-updated",
      updateWatchlistIds,
    );
    updateWatchlistIds();

    return () => {
      ignore = true;
      window.removeEventListener(
        "mediawatch-watchlist-updated",
        updateWatchlistIds,
      );
    };
  }, [currentUser.id]);

  const requestUrl = useMemo(() => {
    if (!query) {
      return "";
    }

    const params = new URLSearchParams({ q: query });
    return `/api/items/search?${params.toString()}`;
  }, [query]);

  const { loading, data, error } = useData(requestUrl);
  const results = (data?.data || []).filter((item) =>
    watchlistIds.has(`${item.media_type}-${item.ext_id}`),
  );

  const handleWatchlist = async (item) => {
    setWatchlistError("");
    try {
      await addToWatchlist(item, currentUser.id);
      setWatchlistIds(
        (current) =>
          new Set([...current, `${item.media_type}-${item.ext_id}`]),
      );
    } catch (requestError) {
      setWatchlistError(requestError.message);
    }
  };

  if (!query) {
    return (
      <Typography color="text.secondary">
        Enter a title to search the MediaWatch database.
      </Typography>
    );
  }

  if (loading || watchlistLoading) {
    return (
      <Stack alignItems="center" sx={{ py: 4 }}>
        <CircularProgress />
      </Stack>
    );
  }

  if (error) {
    return <Typography color="error">{error}</Typography>;
  }

  if (watchlistError) {
    return <Typography color="error">{watchlistError}</Typography>;
  }

  if (!results.length) {
    return <Typography>No database results found for "{query}".</Typography>;
  }

  return (
    <Stack spacing={2}>
      {results.map((item) => {
        const watchlistKey = `${item.media_type}-${item.ext_id}`;
        const inWatchlist = watchlistIds.has(watchlistKey);

        return (
          <ItemCard
            key={watchlistKey}
            title={item.title}
            date={item.release_date}
            description={item.overview}
            rating={(item.vote_average || 0) / 2}
            ratingLabel={(item.vote_average || 0).toFixed(1)}
            imageUrl={`${IMAGE_BASE_URL}${item.poster_path}`}
            imageAlt={`${item.title} poster`}
            onOpen={() =>
              navigate(`/details/${item.media_type}/${item.ext_id}`)
            }
            imageAction={
              <Button
                fullWidth
                variant="contained"
                size="small"
                disabled={inWatchlist}
                onClick={(event) => {
                  event.stopPropagation();
                  handleWatchlist(item);
                }}
              >
                {inWatchlist ? "Added" : "Add to watchlist"}
              </Button>
            }
          />
        );
      })}
    </Stack>
  );
}