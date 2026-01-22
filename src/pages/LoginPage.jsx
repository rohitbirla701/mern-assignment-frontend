import { useState } from "react";
import { Button, Container, TextField, Typography, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [err, setErr] = useState("");

  const submit = async () => {
    try {
      setErr("");
      const user = await login(email, password);
      nav(user.role === "admin" ? "/admin/movies" : "/");
    } catch (e) {
      setErr(e?.response?.data?.message || "Login failed");
    }
  };

  return (
    <Container sx={{ py: 6, maxWidth: 420 }}>
      <Typography variant="h5" fontWeight={800} mb={2}>
        Login
      </Typography>

      {err && <Alert severity="error" sx={{ mb: 2 }}>{err}</Alert>}

      <TextField
        fullWidth
        label="Email"
        sx={{ mb: 2 }}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <TextField
        fullWidth
        type="password"
        label="Password"
        sx={{ mb: 2 }}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button fullWidth variant="contained" onClick={submit}>
        Login
      </Button>
    </Container>
  );
}
