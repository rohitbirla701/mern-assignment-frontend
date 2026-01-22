import { useEffect, useState } from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import api from "../api/apiClient";
import MovieCard from "../components/MovieCard";
import PaginationComp from "../components/Pagination";

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const { data } = await api.get(`/movies?page=${page}&limit=12`);
        setMovies(data.movies || []);
        setTotalPages(data.totalPages || 1);
      } catch (err) {
        console.log("Failed to load movies:", err);
      }
    };

    loadMovies();
  }, [page]);

  return (
    // ✅ maxWidth={false} => full width, no unnecessary left-right space
    <Container maxWidth={false} sx={{ py: 3, px: { xs: 1, sm: 3 } }}>
      <Typography variant="h4" fontWeight={800} mb={2}>
        Home - Movies
      </Typography>

      {/* ✅ Grid spacing balanced */}
      <Grid container spacing={2} sx={{ m: 0 }}>
        {movies.map((m) => (
          <Grid
            item
            key={m._id}
            xs={12}
            sm={6}
            md={4}
            lg={3}
            sx={{
              display: "flex", // ✅ card full height and alignment
            }}
          >
            <MovieCard movie={m} />
          </Grid>
        ))}
      </Grid>

      {/* ✅ Pagination center */}
      <Box sx={{ mt: 4, display: "flex", justifyContent: "center" }}>
        <PaginationComp page={page} totalPages={totalPages} onChange={setPage} />
      </Box>
    </Container>
  );
}
