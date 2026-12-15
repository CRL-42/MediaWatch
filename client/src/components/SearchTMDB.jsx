
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardMedia from "@mui/material/CardMedia";
import CircularProgress from "@mui/material/CircularProgress";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useData } from "../hooks/useData";
import { addToWatchlist, getWatchlist } from "../utils/watchlist";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w342";
const IMAGE_PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='342' height='513'%3E%3Crect width='100%25' height='100%25' fill='%23ddd'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' fill='%23666'%3ENo poster%3C/text%3E%3C/svg%3E";

function getTitle(item) {
  return item.title || item.name || "Untitled";
}

function getDate(item) {
  return item.release_date || item.first_air_date || "";
}

export default function SearchTMDB() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get("q")?.trim() || "";
  const [watchlistIds, setWatchlistIds] = useState(() =>
    new Set(
      getWatchlist().map((item) => `${item.media_type}-${item.id}`),
    ),
  );

  useEffect(() => {
    const updateWatchlistIds = () =>
      setWatchlistIds(
        new Set(
          getWatchlist().map(
            (item) => `${item.media_type}-${item.id}`,
          ),
        ),
      );

    window.addEventListener(
      "mediawatch-watchlist-updated",
      updateWatchlistIds,
    );

    return () =>
      window.removeEventListener(
        "mediawatch-watchlist-updated",
        updateWatchlistIds,
      );
  }, []);

  const requestUrl = useMemo(() => {
    if (!query) {
      return "";
    }

    const params = new URLSearchParams({ q: query, page: "1" });
    return `/api/tmdb/search?${params.toString()}`;
  }, [query]);

  const { loading, data, error } = useData(requestUrl);
  const results = (data?.data?.results || []).filter(
    (item) => item.media_type === "movie" || item.media_type === "tv",
  );

  const handleWatchlist = (event, item) => {
    event.stopPropagation();
    addToWatchlist(item);
  };

  if (!query) {
    return (
      <Typography color="text.secondary">
        Enter a title in the search bar to find movies and series.
      </Typography>
    );
  }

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

  if (!results.length) {
    return <Typography>No TMDB results found for "{query}".</Typography>;
  }

  return (
    <Stack spacing={2}>
      {results.map((item) => {
        const watchlistKey = `${item.media_type}-${item.id}`;
        const inWatchlist = watchlistIds.has(watchlistKey);

        return (
          <Card
            key={watchlistKey}
            sx={{
              display: "flex",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                width: { xs: 120, sm: 180 },
                flexShrink: 0,
              }}
            >
              <CardActionArea
                onClick={() =>
                  navigate(`/details/${item.media_type}/${item.id}`)
                }
              >
                <CardMedia
                  component="img"
                  image={
                    item.poster_path
                      ? `${IMAGE_BASE_URL}${item.poster_path}`
                      : IMAGE_PLACEHOLDER
                  }
                  alt={`${getTitle(item)} poster`}
                  sx={{
                    width: "100%",
                    objectFit: "cover",
                  }}
                />
              </CardActionArea>
              <Box sx={{ p: 1 }}>
                <Button
                  fullWidth
                  variant="contained"
                  size="small"
                  disabled={inWatchlist}
                  onClick={(event) => handleWatchlist(event, item)}
                >
                  {inWatchlist ? "Added" : "Add to watchlist"}
                </Button>
              </Box>
            </Box>

            <CardActionArea
              onClick={() =>
                navigate(`/details/${item.media_type}/${item.id}`)
              }
              sx={{ flex: 1 }}
            >
              <Box sx={{ p: 2 }}>
                <Typography variant="h6" component="h2">
                  {getTitle(item)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {getDate(item)}
                </Typography>
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{ mt: 1 }}
                >
                  <Rating
                    readOnly
                    precision={0.1}
                    value={(item.vote_average || 0) / 2}
                  />
                  <Typography variant="body2">
                    {(item.vote_average || 0).toFixed(1)}
                  </Typography>
                </Stack>
                <Typography
                  variant="body2"
                  sx={{
                    mt: 2,
                    display: "-webkit-box",
                    WebkitLineClamp: 4,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {item.overview || "No description available."}
                </Typography>
              </Box>
            </CardActionArea>
          </Card>
        );
      })}
    </Stack>
  );
}