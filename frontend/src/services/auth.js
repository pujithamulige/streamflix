import axios from "axios";

const BASE_URL = "http://localhost:8080";

// IMPORTANT: withCredentials sends the session cookie on every request
const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,   // <-- this is what makes sessions work
});

// ── API calls ─────────────────────────────────────────────────

export const loginUser = (identifier, password) =>
  api.post("/api/auth/login", { identifier, password });

export const registerUser = (name, username, email, password) =>
  api.post("/api/auth/register", { name, username, email, password });

export const logoutUser = () =>
  api.post("/api/auth/logout");

// Check if session is still alive (call on app load)
export const getMe = () =>
  api.get("/api/auth/me");

// ── Local state helpers ───────────────────────────────────────
// Session is tracked server-side via cookie.
// We store name/role in localStorage just for fast UI rendering
// (not for security — the real auth is the server session cookie).

export const saveUserInfo = (data) => {
  localStorage.setItem("name",     data.name     || "");
  localStorage.setItem("username", data.username || "");
  localStorage.setItem("email",    data.email    || "");
  localStorage.setItem("role",     data.role     || "USER");
};

export const clearUserInfo = () => {
  localStorage.removeItem("name");
  localStorage.removeItem("username");
  localStorage.removeItem("email");
  localStorage.removeItem("role");
};

export const getName     = () => localStorage.getItem("name");
export const getUsername = () => localStorage.getItem("username");
export const getRole     = () => localStorage.getItem("role");
export const isLoggedIn  = () => !!localStorage.getItem("role");

export const logout = async () => {
  try { await logoutUser(); } catch (_) {}
  clearUserInfo();
};