import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { getUser } from "../../utils/auth";

export default function PatientDashboard() {
  const user = getUser();
  const navigate = useNavigate();

  const cardStyle = {
    background: "white", padding: "24px", borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)", cursor: "pointer",
    width: "200px", textAlign: "center",
  };

  return (
    <div>
      <Navbar />
      <div style={{ padding: "24px" }}>
        <h2>Welcome, {user?.name} 👋</h2>
        <p style={{ color: "#666" }}>Clinic: {user?.clinicName}</p>
        <div style={{ display: "flex", gap: "16px", marginTop: "24px" }}>
          <div style={cardStyle} onClick={() => navigate("/patient/appointments")}>
            <h3>📅</h3>
            <p>My Appointments</p>
          </div>
        </div>
      </div>
    </div>
  );
}