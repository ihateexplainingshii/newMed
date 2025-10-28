import * as React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../../../../store/authStore";
import { DashboardLayout } from "./DashboardLayout"; // Use the new layout

interface ProtectedRouteProps {
  roles: string[]; // Array of roles allowed to access this route
  children?: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  roles,
  children,
}) => {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    // User is not authenticated, redirect to login page
    return <Navigate to="/login" replace />;
  }

  if (user && !roles.includes(user.role)) {
    // User is authenticated but does not have the required role
    return <Navigate to="/unauthorized" replace />;
  }

  // User is authenticated and has the correct role
  // Render the DashboardLayout, and pass children to it
  return <DashboardLayout>{children || <Outlet />}</DashboardLayout>;
};

export default ProtectedRoute;