import { useEffect, useState } from "react";
import { Button, Container, Stack, TextField, Typography } from "@mui/material";
import api from "../api/apiClient";
import { useNavigate, useParams } from "react-router-dom";

export default function AdminEditMovie() {
  const { id } = useParams();
  const nav = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    rating: "",
    releaseDate: "",
    duration: "",
    poster: "",
  });

  const change = (key, value) => setForm({ ...form, [key]: value });

  const loadMovie = async () => {
    // NOTE: backend me GET /movies/:id nahi tha
    // so we fetch all and find (simple)
    const { data } = await api.get("/movies?page=1&limit=200");
    const found = data.movies.find((m) => m._id === id);
    if (found) {
      setForm({
        title: found.title || "",
        description: found.description || "",
        rating: found.rating || "",
        releaseDate: found.releaseDate ? found.releaseDate.slice(0, 10) : "",
        duration: found.duration || "",
        poster: found.poster || "",
      });
    }
  };

  const update = async () => {
    await api.put(`/movies/${id}`, {
      ...form,
      rating: Number(form.rating || 0),
      duration: Number(form.duration || 0),
    });
    alert("✅ Movie Updated");
    nav("/admin/movies");
  };

  useEffect(() => {
    loadMovie();
  }, []);

  return (
    <Container sx={{ py: 3, maxWidth: 650 }}>
      <Typography variant="h4" fontWeight={800} mb={2}>
        Admin - Edit Movie
      </Typography>

      <Stack spacing={2}>
        <TextField label="Title" value={form.title} onChange={(e) => change("title", e.target.value)} />
        <TextField label="Description" value={form.description} onChange={(e) => change("description", e.target.value)} />
        <TextField label="Rating" type="number" value={form.rating} onChange={(e) => change("rating", e.target.value)} />
        <TextField label="Release Date" type="date" InputLabelProps={{ shrink: true }} value={form.releaseDate} onChange={(e) => change("releaseDate", e.target.value)} />
        <TextField label="Duration (min)" type="number" value={form.duration} onChange={(e) => change("duration", e.target.value)} />
        <TextField label="Poster URL" value={form.poster} onChange={(e) => change("poster", e.target.value)} />

        <Button variant="contained" onClick={update}>
          Update Movie
        </Button>
      </Stack>
    </Container>
  );
}
