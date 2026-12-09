import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { isAuth, isAuthReady } = useAuth();
  const location = useLocation();

  if (!isAuthReady) return <div className="loading">Загрузка...</div>;
  if (!isAuth) return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
}
