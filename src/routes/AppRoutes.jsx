import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import SearchPage from "../pages/SearchPage";
import LoginPage from "../pages/LoginPage";
import SignupPage from "../pages/SignupPage";
import ProtectedRoute from "../components/protectedRoute";
import AdminManageMovies from "../pages/AdminManagemovie";
import AdminAddMovie from "../pages/AdminAddMovie";
import AdminEditMovie from "../pages/AdminEditMovie";

export default function AppRoutes() {
  return (
    <Routes>
      {/* User Pages */}
      <Route path="/" element={<HomePage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />


      {/* Admin Protected Routes */}
      <Route
        path="/admin/movies"
        element={
          <ProtectedRoute role="admin">
            <AdminManageMovies />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/add"
        element={
          <ProtectedRoute role="admin">
            <AdminAddMovie />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/edit/:id"
        element={
          <ProtectedRoute role="admin">
            <AdminEditMovie />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
