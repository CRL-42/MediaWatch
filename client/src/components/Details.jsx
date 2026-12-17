import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Container from "@mui/material/Container";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Rating from "@mui/material/Rating";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useData } from "../hooks/useData";
import {
  addToWatchlist,
  getWatchlist,
} from "../utils/watchlist";
import { useUserContext } from "../context/UserContext";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function getTitle(details) {
  return details?.title || details?.name || "Media details";
}

function getDate(details) {
  return details?.release_date || details?.first_air_date;
}

export default function Details() {
  const { mediaType, id } = useParams();
  const { currentUser } = useUserContext();
  const [watchlistIds, setWatchlistIds] = useState(new Set());
  const [watchlistError, setWatchlistError] = useState("");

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
        }
      } catch (requestError) {
        if (!ignore) {
          setWatchlistError(requestError.message);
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

  const requestUrl =
    mediaType && id ? `/api/tmdb/${mediaType}/${id}` : null;
  const { loading, data, error } = useData(requestUrl);
  const details = data?.data || null;

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Stack alignItems="center">
          <CircularProgress />
        </Stack>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography color="error">{error}</Typography>
      </Container>
    );
  }

  const title = getTitle(details);
  const date = getDate(details);
  const runtime =
    details.runtime ||
    (details.episode_run_time?.length ? details.episode_run_time[0] : null);
  const watchlistKey = `${mediaType}-${id}`;
  const inWatchlist = watchlistIds.has(watchlistKey);
  const seasons = details.seasons?.filter((season) => season.season_number > 0);

  const handleWatchlist = async () => {
    setWatchlistError("");

    try {
      await addToWatchlist({
        ...details,
        id: Number(id),
        media_type: mediaType,
      }, currentUser.id);
      setWatchlistIds((current) => new Set([...current, watchlistKey]));
    } catch (requestError) {
      setWatchlistError(requestError.message);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Button
            variant="contained"
            disabled={inWatchlist}
            onClick={handleWatchlist}
          >
            {inWatchlist ? "Added to watchlist" : "Add to watchlist"}
          </Button>
          {watchlistError && (
            <Typography color="error">{watchlistError}</Typography>
          )}
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 4,
          }}
        >
          <CardMedia
            component="img"
            image={
              details.poster_path
                ? `${IMAGE_BASE_URL}${details.poster_path}`
                : ""
            }
            alt={`${title} poster`}
            sx={{
              width: { xs: "100%", md: 360 },
              maxHeight: 540,
              objectFit: "cover",
              borderRadius: 2,
            }}
          />

          <Box sx={{ flex: 1 }}>
            <Typography variant="h3" component="h1" gutterBottom>
              {title}
            </Typography>

            <Stack direction="row" spacing={1} alignItems="center">
              <Rating
                readOnly
                precision={0.1}
                value={(details.vote_average || 0) / 2}
              />
              <Typography>
                {(details.vote_average || 0).toFixed(1)} / 10
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 2 }}>
              {details.genres?.map((genre) => (
                <Chip key={genre.id} label={genre.name} />
              ))}
            </Stack>

            <Stack spacing={1} sx={{ mt: 3 }}>
              {date && <Typography>Release date: {date}</Typography>}
              {runtime && <Typography>Runtime: {runtime} minutes</Typography>}
              {details.status && (
                <Typography>Status: {details.status}</Typography>
              )}
              {details.number_of_seasons && (
                <Typography>Seasons: {details.number_of_seasons}</Typography>
              )}
              {details.credits?.cast?.[0] && (
                <Typography>
                  Main cast:{" "}
                  {details.credits.cast
                    .slice(0, 4)
                    .map((person) => person.name)
                    .join(", ")}
                </Typography>
              )}
            </Stack>
          </Box>
        </Box>

        <Box>
          <Typography variant="h5" component="h2" gutterBottom>
            Description
          </Typography>
          <Typography>
            {details.overview || "No overview available."}
          </Typography>
        </Box>

        {mediaType === "tv" && seasons?.length > 0 && (
          <Box>
            <Typography variant="h5" component="h2" gutterBottom>
              Seasons
            </Typography>
            <Stack spacing={1}>
              {seasons.map((season) => (
                <Card key={season.id}>
                  <Typography>{season.name}</Typography>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    alignItems={{ xs: "stretch", sm: "center" }}
                  >
                    <Box size="small" sx={{ minWidth: 180 }}>
                      <Typography>{season.episode_count} episodes</Typography>
                    </Box>
                    <FormControl size="small" sx={{ minWidth: 180 }}>
                      <InputLabel>Watch status</InputLabel>
                      <Select label="Watch status" defaultValue="not-watched">
                        <MenuItem value="not-watched">Not watched</MenuItem>
                        <MenuItem value="watching">Watching</MenuItem>
                        <MenuItem value="watched">Watched</MenuItem>
                      </Select>
                    </FormControl>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Typography variant="body2">Rating</Typography>
                      <Rating precision={0.5} />
                    </Stack>
                  </Stack>
                </Card>
              ))}
            </Stack>
          </Box>
        )}
      </Stack>
    </Container>
  );
}
