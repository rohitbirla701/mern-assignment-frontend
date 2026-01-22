import { useState } from "react";
import { Container, Grid, TextField, Typography, MenuItem } from "@mui/material";
import api from "../api/apiClient";
import MovieCard from "../components/MovieCard";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [movies, setMovies] = useState([]);
  const [sortBy, setSortBy] = useState("rating");

  const handleSearch = async (value) => {
    setQ(value);
    if (!value.trim()) return setMovies([]);

    const { data } = await api.get(`/movies/search?q=${value}`);
    setMovies(data.movies);
  };

  const handleSort = async (field) => {
    setSortBy(field);
    const { data } = await api.get(`/movies/sorted?by=${field}&order=desc`);
    setMovies(data.movies);
  };

  return (
    <Container sx={{ py: 3 }}>
      <Typography variant="h4" fontWeight={700} mb={2}>
        Search Movies
      </Typography>

      <TextField
        fullWidth
        placeholder="Search by name or description..."
        value={q}
        onChange={(e) => handleSearch(e.target.value)}
      />

      <TextField
        select
        label="Sort By"
        value={sortBy}
        onChange={(e) => handleSort(e.target.value)}
        sx={{ mt: 2, width: 240 }}
      >
        <MenuItem value="title">Name</MenuItem>
        <MenuItem value="rating">Rating</MenuItem>
        <MenuItem value="releaseDate">Release Date</MenuItem>
        <MenuItem value="duration">Duration</MenuItem>
      </TextField>

      <Grid container spacing={2} sx={{ mt: 1 }}>
        {movies.map((m) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={m._id}>
            <MovieCard movie={m} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
