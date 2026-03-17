import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { logout, getUser } from "../utils/auth";

export default function Navbar() {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navStyle = {
    background: "#1a1a2e",
    color: "white",
    padding: "12px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  };

  const linkStyle = {
    color: "white",
    marginRight: "16px",
    textDecoration: "none",
  };

  return (
    <nav style={navStyle}>
      <div>
        <strong>🏥 CMS</strong>
        {user?.role === "admin" && (
          <>
            <Link style={linkStyle} to="/admin/dashboard"> Dashboard</Link>
            <Link style={linkStyle} to="/admin/users"> Users</Link>
          </>
        )}
        {user?.role === "patient" && (
          <>
            <Link style={linkStyle} to="/patient/dashboard"> Dashboard</Link>
            <Link style={linkStyle} to="/patient/appointments"> Appointments</Link>
          </>
        )}
        {user?.role === "receptionist" && (
          <Link style={linkStyle} to="/receptionist/queue"> Queue</Link>
        )}
        {user?.role === "doctor" && (
          <Link style={linkStyle} to="/doctor/queue"> My Queue</Link>
        )}
      </div>
      <div>
        <span style={{ marginRight: "12px" }}>👤 {user?.name} ({user?.role})</span>
        <button onClick={handleLogout} style={{ padding: "6px 12px", cursor: "pointer" }}>
          Logout
        </button>
      </div>
    </nav>
  );
}