import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import API from "../../api/axios";

export default function AdminDashboard() {
  const [clinic, setClinic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/admin/clinic")
      .then((res) => setClinic(res.data))
      .catch(() => setError("Failed to load clinic info"))
      .finally(() => setLoading(false));
  }, []);

  const cardStyle = {
    background: "white",
    padding: "24px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginTop: "24px",
    maxWidth: "600px",
  };

  return (
    <div>
      <Navbar />
      <div style={{ padding: "24px" }}>
        <h2>Admin Dashboard</h2>
        {loading && <p>Loading clinic info...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {clinic && (
          <div style={cardStyle}>
            <h3>🏥 {clinic.name}</h3>
            <p><strong>Code:</strong> {clinic.code}</p>
            <p><strong>Email:</strong> {clinic.email}</p>
            <p><strong>Total Doctors:</strong> {clinic.doctorCount ?? "N/A"}</p>
            <p><strong>Total Patients:</strong> {clinic.patientCount ?? "N/A"}</p>
          </div>
        )}
      </div>
    </div>
  );
}