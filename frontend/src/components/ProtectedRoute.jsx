import { Navigate } from "react-router-dom";
import { isLoggedIn, getRole } from "../services/auth";

// Redirects to /login if not logged in
export function ProtectedRoute({ children }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

// Redirects to /login if not logged in, or / if not ADMIN
export function AdminRoute({ children }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }
  if (getRole() !== "ADMIN") {
    return <Navigate to="/" replace />;
  }
  return children;
}