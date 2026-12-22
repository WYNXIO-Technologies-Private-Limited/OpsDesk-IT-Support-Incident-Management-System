
import { useEffect, useState, cloneElement } from "react";
import { Navigate } from "react-router-dom";

import { getCurrentUser } from "../services/authService";

function ProtectedRoute({ children, allowedRoles }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const checkAuthentication = async () => {
      try {
        const response = await getCurrentUser();

        if (active) {
          setUser(response.user);
        }
      } catch (error) {
        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    checkAuthentication();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        Checking authentication...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (
    allowedRoles &&
    !allowedRoles.includes(user.role)
  ) {
    const destination =
      user.role === "admin"
        ? "/admin/dashboard"
        : "/dashboard";

    return <Navigate to={destination} replace />;
  }

  // PASS AUTHENTICATED USER TO CHILD COMPONENT
  return cloneElement(children, { user });
}

export default ProtectedRoute;
