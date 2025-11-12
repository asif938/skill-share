import React from "react";
import { Navigate, useLocation } from "react-router";
import { useAuthState } from "react-firebase-hooks/auth"; // optional hook
import { auth } from "../firebase/firebase.config";

export default function ProtectedRoute({ children }) {
  const [user, loading] = useAuthState(auth);
  const location = useLocation();

  if (loading) return <div>Loading...</div>;
  if (!user) {
    // send to login and preserve intended path
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}
