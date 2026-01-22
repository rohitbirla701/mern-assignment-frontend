import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <AppBar position="sticky">
      <Toolbar>
        <Typography
          component={Link}
          to="/"
          variant="h6"
          sx={{ textDecoration: "none", color: "inherit", fontWeight: 800 }}
        >
          🎬 MovieApp
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        {/* Common Links */}
        <Button color="inherit" component={Link} to="/">
          Home
        </Button>

        <Button color="inherit" component={Link} to="/search">
          Search
        </Button>

        {/* Admin Link */}
        {user?.role === "admin" && (
          <Button color="inherit" component={Link} to="/admin/movies">
            Admin
          </Button>
        )}

        {/* Auth Buttons */}
        {!user ? (
          <>
            <Button color="inherit" component={Link} to="/login">
              Login
            </Button>
            <Button color="inherit" component={Link} to="/signup">
              Signup
            </Button>
          </>
        ) : (
          <>
            <Typography sx={{ mx: 2, fontWeight: 700 }}>
              {user.name} ({user.role})
            </Typography>

            <Button
              color="inherit"
              onClick={() => {
                logout();
                nav("/login");
              }}
            >
              Logout
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}
