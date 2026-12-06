import { Navigate, Outlet } from "react-router-dom";
import { tokenExpired } from "../lib/session";

// Minimal client-side gate — the real authorization boundary is the backend's
// requireAuth/requireRole middleware. This just avoids flashing a portal to a
// signed-out visitor before the API call fails. A4 (IAM020): an expired token counts as signed out.
export default function RequireToken() {
  const token = localStorage.getItem("kvbdtc_token");
  if (!token) return <Navigate to="/login" replace />;
  if (tokenExpired(token)) {
    localStorage.removeItem("kvbdtc_token");
    return <Navigate to="/login?reason=expired" replace />;
  }
  return <Outlet />;
}
