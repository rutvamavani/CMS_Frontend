import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import API from "../../api/axios";

export default function DoctorQueue() {
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/doctor/queue")
      .then((res) => setQueue(res.data))
      .catch(() => setError("Failed to load queue"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Navbar />
      <div style={{ padding: "24px" }}>
        <h2>Today's Queue</h2>
        {loading && <p>Loading...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {!loading && queue.length === 0 && <p>No patients in queue today.</p>}
        {queue.map((entry) => (
          <div key={entry.id || entry._id} style={{
            background: "white", padding: "16px", marginBottom: "10px",
            borderRadius: "8px", boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
            display: "flex", justifyContent: "space-between", alignItems: "center"
          }}>
            <div>
              <strong>Token #{entry.token}</strong>
              <p style={{ margin: "4px 0 0", color: "#555" }}>
                Patient: {entry.patientName || "N/A"}
              </p>
              <p style={{ margin: "4px 0 0", color: "#555" }}>Status: {entry.status}</p>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => navigate(`/doctor/prescription/${entry.appointmentId}`)}
                style={{ padding: "6px 14px", background: "#6a1b9a", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                + Prescription
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}