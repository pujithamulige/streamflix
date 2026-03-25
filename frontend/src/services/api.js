import axios from "axios";

const BASE_URL = "http://localhost:8080";

// withCredentials: true sends the session cookie on every request
const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export const getFeatured  = () => api.get("/api/movies/featured");
export const getTop10     = () => api.get("/api/movies/top10");
export const getCategory  = (cat) => api.get(`/api/movies/category/${cat}`);
export const getAllMovies  = () => api.get("/api/movies");
export const createMovie  = (movie) => api.post("/api/movies", movie);
export const updateMovie  = (id, movie) => api.put(`/api/movies/${id}`, movie);
export const deleteMovie  = (id) => api.delete(`/api/movies/${id}`);