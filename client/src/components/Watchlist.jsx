
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {
  getWatchlist,
  removeFromWatchlist,
} from "../utils/watchlist";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w342";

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
      {items.map((item) => {
        const title = item.title || item.name || "Untitled";

        return (
          <Card
            key={`${item.media_type}-${item.id}`}
            sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" } }}
          >
            <CardMedia
              component="img"
              image={`${IMAGE_BASE_URL}${item.poster_path}`}
              alt={`${title} poster`}
              sx={{ width: { xs: "100%", sm: 180 }, objectFit: "cover" }}
            />
            <Box sx={{ p: 2, flex: 1 }}>
              <Typography variant="h6">{title}</Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                {item.overview || "No description available."}
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                <Button
                  variant="contained"
                  onClick={() =>
                    navigate(`/details/${item.media_type}/${item.id}`)
                  }
                >
                  Details
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => {
                    removeFromWatchlist(item);
                    setItems(getWatchlist());
                  }}
                >
                  Remove
                </Button>
              </Stack>
            </Box>
          </Card>
        );
      })}
    </Stack>
  );
}