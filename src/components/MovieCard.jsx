import {
  Card,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography,
  Box,
} from "@mui/material";

export default function MovieCard({ movie }) {
  const poster =
    movie?.poster || "https://via.placeholder.com/300x420.png?text=No+Poster";

  const title = movie?.title || "Untitled";

  const rating =
    movie?.rating !== undefined && movie?.rating !== null ? movie.rating : 0;

  const duration =
    movie?.duration !== undefined && movie?.duration !== null
      ? movie.duration
      : 0;

  const releaseDate = movie?.releaseDate
    ? String(movie.releaseDate).slice(0, 10)
    : "N/A";

  const description = movie?.description?.trim()
    ? movie.description.trim()
    : "No description available";

  return (
    <Card
      sx={{
        width: "100%",
        height: "100%",
        borderRadius: 3,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "0.2s",
        cursor: "pointer",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 6,
        },
      }}
    >
      <CardMedia
        component="img"
        image={poster}
        alt={title}
        sx={{
          height: 240,
          objectFit: "cover",
        }}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography
          variant="h6"
          fontWeight={800}
          gutterBottom
          sx={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
          title={title}
        >
          {title}
        </Typography>

        <Box sx={{ mb: 1.5 }}>
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
            <Chip
              label={`⭐ ${rating}`}
              size="small"
              sx={{ fontWeight: 700 }}
            />
            <Chip
              label={`⏱️ ${duration} min`}
              size="small"
              sx={{ fontWeight: 700 }}
            />
            <Chip
              label={`📅 ${releaseDate}`}
              size="small"
              sx={{ fontWeight: 700 }}
            />
          </Stack>
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}
