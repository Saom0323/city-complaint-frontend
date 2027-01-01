import { Navigate, Outlet, useLocation } from "react-router";

import { useAuth } from "../context/AuthContext";
import { ErrorState, Loading } from "./States";

/** Only for logged-in users, and only for one role if `role` is given. */
export function ProtectedRoute({ role }) {
  const { user, loading, error, retry } = useAuth();
  const location = useLocation();

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={retry} />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (role && user.role !== role) return <Navigate to="/dashboard" replace />;
  return <Outlet />;
}

/** Login and signup: a logged-in user goes to the page they wanted instead. */
export function GuestRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Loading />;
  if (user) return <Navigate to={location.state?.from ?? "/dashboard"} replace />;
  return <Outlet />;
}
