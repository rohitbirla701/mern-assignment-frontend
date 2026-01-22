import { useState } from "react";
import { Alert, Button, Container, TextField, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function SignupPage() {
    const { register } = useAuth();
    const nav = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [err, setErr] = useState("");
    const [success, setSuccess] = useState("");

    const submit = async () => {
        try {
            setErr("");
            setSuccess("");

            if (!name || !email || !password) {
                setErr("All fields are required");
                return;
            }

            await register(name, email, password);
            setSuccess("✅ Account created successfully! Please login.");

            setTimeout(() => nav("/login"), 1000);
        } catch (e) {
            setErr(e?.response?.data?.message || "Signup failed");
        }
    };

    return (
        <Container sx={{ py: 6, maxWidth: 420 }}>
            <Typography variant="h5" fontWeight={800} mb={2}>
                Sign Up
            </Typography>

            {err && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {err}
                </Alert>
            )}

            {success && (
                <Alert severity="success" sx={{ mb: 2 }}>
                    {success}
                </Alert>
            )}

            <TextField
                fullWidth
                label="Name"
                sx={{ mb: 2 }}
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <TextField
                fullWidth
                label="Email"
                sx={{ mb: 2 }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <TextField
                fullWidth
                label="Password"
                type="password"
                sx={{ mb: 2 }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <Button fullWidth variant="contained" onClick={submit}>
                Create Account
            </Button>

            <Typography sx={{ mt: 2 }} textAlign="center">
                Already have an account?{" "}
                <Link to="/login" style={{ fontWeight: 700 }}>
                    Login
                </Link>
            </Typography>
        </Container>
    );
}
