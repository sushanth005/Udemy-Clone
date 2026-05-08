import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function DashboardRouter() {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUserRole = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/auth/me", {
          withCredentials: true
        });
        setUserRole(response.data.role);
      } catch (error) {
        console.error("Error fetching user role:", error);
        // Redirect to login if not authenticated
        window.location.href = "/login";
      } finally {
        setLoading(false);
      }
    };

    checkUserRole();
  }, []);

  useEffect(() => {
    if (!loading && userRole) {
      if (userRole === "STUDENT") navigate("/profile/student", { replace: true });
      else if (userRole === "MENTOR") navigate("/profile/mentor", { replace: true });
    }
  }, [loading, userRole, navigate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-lg">Loading dashboard...</div>
      </div>
    );
  }

  return null;
}

export default DashboardRouter;