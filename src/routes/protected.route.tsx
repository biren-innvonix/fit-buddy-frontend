import { Navigate, Outlet } from "react-router-dom";
import Cookies from "js-cookie";
import { STORAGE_KEYS } from "@/lib/constants";

const isAuthenticated = () => {
  return !!Cookies.get(STORAGE_KEYS.ACCESS_TOKEN);
};

export default function ProtectedRoute() {
  return isAuthenticated() ? <Outlet /> : <Navigate to="/signin" replace />;
}
