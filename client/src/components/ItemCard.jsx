import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardMedia from "@mui/material/CardMedia";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function ItemCard({
  title,
  date,
  description,
  rating,
  ratingLabel,
  imageUrl,
  imageAlt,
  onOpen,
  imageAction,
  contentAction,
}) {
  const content = (
    <Box sx={{ p: 2, flex: 1 }}>
      <Typography variant="h6" component="h2">
        {title}
      </Typography>

      {date && (
        <Typography variant="body2" color="text.secondary">
          {date}
        </Typography>
      )}

      {rating !== undefined && (
        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{ mt: 1 }}
        >
          <Rating readOnly precision={0.1} value={rating || 0} />
          {ratingLabel !== undefined && (
            <Typography variant="body2">{ratingLabel}</Typography>
          )}
        </Stack>
      )}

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
        {description || "No description available."}
      </Typography>

      {contentAction && <Box sx={{ mt: 2 }}>{contentAction}</Box>}
    </Box>
  );

  return (
    <Card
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
        <CardActionArea onClick={onOpen}>
          <CardMedia
            component="img"
            image={imageUrl}
            alt={imageAlt || `${title} poster`}
            sx={{ width: "100%", objectFit: "cover" }}
          />
        </CardActionArea>
        {imageAction && <Box sx={{ p: 1 }}>{imageAction}</Box>}
      </Box>

      {contentAction ? (
        content
      ) : (
        <CardActionArea onClick={onOpen} sx={{ flex: 1 }}>
          {content}
        </CardActionArea>
      )}
    </Card>
  );
}