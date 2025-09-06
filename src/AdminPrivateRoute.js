// src/Component/Routes/AdminPrivateRoute.jsx
import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useIsAuthenticated, useAuthUser } from "react-auth-kit";

const AdminPrivateRoute = () => {
  const isAuthenticated = useIsAuthenticated();
  const auth = useAuthUser();

  // Not logged in → redirect to admin-login
  if (!isAuthenticated()) {
    return <Navigate to="/admin-login" replace />;
  }

  // Logged in but not admin → block access
  if (auth()?.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  // ✅ Allow access
  return <Outlet />;
};

export default AdminPrivateRoute;
