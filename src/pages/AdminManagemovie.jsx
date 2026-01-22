import { useEffect, useState } from "react";
import {
  Button,
  Container,
  Stack,
  Typography,
  Paper,
  Divider,
} from "@mui/material";
import api from "../api/apiClient";
import { useNavigate } from "react-router-dom";

export default function AdminManageMovies() {
  const [movies, setMovies] = useState([]);
  const nav = useNavigate();

  const load = async () => {
    const { data } = await api.get("/movies?page=1&limit=100");
    setMovies(data.movies);
  };

  const del = async (id) => {
    if (!confirm("Delete this movie?")) return;
    await api.delete(`/movies/${id}`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <Container sx={{ py: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h4" fontWeight={800}>
          Admin - Manage Movies
        </Typography>

        <Button variant="contained" onClick={() => nav("/admin/add")}>
          Add Movie
        </Button>
      </Stack>

      <Paper sx={{ mt: 3, p: 2, borderRadius: 3 }}>
        <Typography fontWeight={700} mb={2}>
          Movies List
        </Typography>

        {movies.map((m, idx) => (
          <div key={m._id}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              sx={{ py: 1.2 }}
            >
              <Typography fontWeight={700}>
                {idx + 1}. {m.title}
              </Typography>

              <Stack direction="row" spacing={1}>
                <Button
                  variant="outlined"
                  onClick={() => nav(`/admin/edit/${m._id}`)}
                >
                  Edit
                </Button>
                <Button
                  variant="contained"
                  color="error"
                  onClick={() => del(m._id)}
                >
                  Delete
                </Button>
              </Stack>
            </Stack>
            <Divider />
          </div>
        ))}
      </Paper>
    </Container>
  );
}
