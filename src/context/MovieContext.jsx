import { createContext, useContext, useState } from "react";
import api from "../api/apiClient";

const MovieContext = createContext(null);

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [pageData, setPageData] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
    limit: 12,
  });

  const fetchMovies = async (page = 1, limit = 12) => {
    const { data } = await api.get(`/movies?page=${page}&limit=${limit}`);
    setMovies(data.movies);
    setPageData({
      page: data.page,
      totalPages: data.totalPages,
      total: data.total,
      limit: data.limit,
    });
  };

  const searchMovies = async (q) => {
    const { data } = await api.get(`/movies/search?q=${encodeURIComponent(q)}`);
    setMovies(data.movies);
  };

  const sortedMovies = async (by = "rating", order = "desc") => {
    const { data } = await api.get(`/movies/sorted?by=${by}&order=${order}`);
    setMovies(data.movies);
  };

  return (
    <MovieContext.Provider
      value={{
        movies,
        pageData,
        fetchMovies,
        searchMovies,
        sortedMovies,
        setMovies,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export const useMovies = () => useContext(MovieContext);
