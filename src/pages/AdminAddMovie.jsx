import { useState } from "react";
import { Button, Container, Stack, TextField, Typography } from "@mui/material";
import api from "../api/apiClient";
import { useNavigate } from "react-router-dom";

export default function AdminAddMovie() {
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

  const submit = async () => {
    await api.post("/movies", {
      ...form,
      rating: Number(form.rating || 0),
      duration: Number(form.duration || 0),
    });
    alert("✅ Movie Added");
    nav("/admin/movies");
  };

  return (
    <Container sx={{ py: 3, maxWidth: 650 }}>
      <Typography variant="h4" fontWeight={800} mb={2}>
        Admin - Add Movie
      </Typography>

      <Stack spacing={2}>
        <TextField label="Title" value={form.title} onChange={(e) => change("title", e.target.value)} />
        <TextField label="Description" value={form.description} onChange={(e) => change("description", e.target.value)} />
        <TextField label="Rating" type="number" value={form.rating} onChange={(e) => change("rating", e.target.value)} />
        <TextField label="Release Date" type="date" InputLabelProps={{ shrink: true }} value={form.releaseDate} onChange={(e) => change("releaseDate", e.target.value)} />
        <TextField label="Duration (min)" type="number" value={form.duration} onChange={(e) => change("duration", e.target.value)} />
        <TextField label="Poster URL" value={form.poster} onChange={(e) => change("poster", e.target.value)} />

        <Button variant="contained" onClick={submit}>
          Add Movie
        </Button>
      </Stack>
    </Container>
  );
}
