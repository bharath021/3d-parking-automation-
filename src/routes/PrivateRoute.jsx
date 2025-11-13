import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../Authentication/AuthProvider";

const PrivateRoute = () => {
  const { token } = useAuth();  // ✅ Make sure you're getting the token from context
  if (!token) {
    return <Navigate to="/login" />;  // ✅ Redirect if no token
  }
  return <Outlet />;  // ✅ Render the child routes if token exists
};

export default PrivateRoute;