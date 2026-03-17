import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import API from "../../api/axios";

export default function AddPrescription() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ medicines: "", notes: "" });
  const [report, setReport] = useState({ diagnosis: "", tests: "", remarks: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmitPrescription = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await API.post(`/prescriptions/${appointmentId}`, form);
      setSuccess("Prescription added!");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add prescription");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReport = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await API.post(`/reports/${appointmentId}`, report);
      setSuccess("Report added! Redirecting...");
      setTimeout(() => navigate("/doctor/queue"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add report");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%", padding: "8px", marginBottom: "12px",
    border: "1px solid #ccc", borderRadius: "4px", fontSize: "14px",
    boxSizing: "border-box",
  };

  const cardStyle = {
    background: "white", padding: "24px", borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)", marginBottom: "24px", maxWidth: "500px"
  };

  return (
    <div>
      <Navbar />
      <div style={{ padding: "24px" }}>
        <h2>Appointment #{appointmentId}</h2>
        {success && <p style={{ color: "green" }}>{success}</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* Prescription Form */}
        <div style={cardStyle}>
          <h3> Add Prescription</h3>
          <form onSubmit={handleSubmitPrescription}>
            <textarea style={inputStyle} placeholder="Medicines (e.g. Paracetamol 500mg)"
              value={form.medicines} rows={3}
              onChange={(e) => setForm({ ...form, medicines: e.target.value })} required />
            <textarea style={inputStyle} placeholder="Notes"
              value={form.notes} rows={2}
              onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            <button type="submit" disabled={loading}
              style={{ padding: "8px 20px", background: "#6a1b9a", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
              {loading ? "Saving..." : "Save Prescription"}
            </button>
          </form>
        </div>

        {/* Report Form */}
        <div style={cardStyle}>
          <h3>📋 Add Report</h3>
          <form onSubmit={handleSubmitReport}>
            <input style={inputStyle} placeholder="Diagnosis"
              value={report.diagnosis}
              onChange={(e) => setReport({ ...report, diagnosis: e.target.value })} required />
            <input style={inputStyle} placeholder="Tests recommended"
              value={report.tests}
              onChange={(e) => setReport({ ...report, tests: e.target.value })} />
            <textarea style={inputStyle} placeholder="Remarks" rows={3}
              value={report.remarks}
              onChange={(e) => setReport({ ...report, remarks: e.target.value })} />
            <button type="submit" disabled={loading}
              style={{ padding: "8px 20px", background: "#1565c0", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
              {loading ? "Saving..." : "Save Report"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}