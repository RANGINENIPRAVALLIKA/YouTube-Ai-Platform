import { Navigate, Outlet } from "react-router-dom";
import { DEFAULT_ROUTES } from "../constants/app.constants.js";
import { useAuth } from "../hooks/useAuth.js";

export function PublicRoute() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to={DEFAULT_ROUTES.DASHBOARD} replace />;
  }

  return <Outlet />;
}
