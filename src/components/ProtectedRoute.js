import React from "react";
import { Navigate } from "react-router-dom";
import { getUser, isAuthenticated } from "../utils/auth";

export default function ProtectedRoute({ children, role }) {
  const user = getUser();

  if (!isAuthenticated() || !user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;

  return children;
}