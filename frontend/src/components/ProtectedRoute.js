import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import authService from '../services/authService';

const ProtectedRoute = ({ children, requiredRole = null, allowedRoles = null }) => {
  const location = useLocation();
  
  // Check if user is logged in
  if (!authService.isLoggedIn()) {
    // Redirect to login page with return url
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If specific role is required
  if (requiredRole) {
    if (!authService.hasRole(requiredRole)) {
      // Redirect to unauthorized page or dashboard
      return <Navigate to="/unauthorized" replace />;
    }
  }

  // If multiple roles are allowed
  if (allowedRoles && Array.isArray(allowedRoles)) {
    const hasAllowedRole = allowedRoles.some(role => authService.hasRole(role));
    if (!hasAllowedRole) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  // User is authenticated and authorized
  return children;
};

export default ProtectedRoute;