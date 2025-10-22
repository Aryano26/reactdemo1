import React from "react";
import { useAuth } from "../context/AuthContext";

function AdminDashboard() {
  const { user } = useAuth();

  return (
    <div className="dashboard-container">
      <h1>Admin Dashboard</h1>
      <p>Welcome, {user?.name || "Admin"}!</p>
      <p>This section is accessible only to admins.</p>
    </div>
  );
}

export default AdminDashboard;
