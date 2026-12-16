import HeadingAppBar from "../components/HeadingAppBar";
import SearchDB from "../components/SearchDB";
import SearchTMDB from "../components/SearchTMDB";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function SearchPage() {

  return (
    <div className="Searchpage"> 
      <HeadingAppBar />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Stack spacing={4}>
          <Stack spacing={2}>
            <Typography variant="h6" component="h1">
              Watchlist
            </Typography>
            <SearchDB />
          </Stack>
          <Stack spacing={2}>
            <Typography variant="h6" component="h2">
              Supplied by TMDB
            </Typography>
            <SearchTMDB />
          </Stack>
        </Stack>
      </Container>
    </div>
  ) 
}