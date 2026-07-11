import { Navigate, Outlet, useLocation } from "react-router-dom";
import { DEFAULT_ROUTES } from "../constants/app.constants.js";
import { useAuth } from "../hooks/useAuth.js";

export function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to={DEFAULT_ROUTES.LOGIN}
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return <Outlet />;
}
