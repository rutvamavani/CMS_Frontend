import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import API from "../../api/axios";

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ appointmentDate: "", timeSlot: "" });
  const [booking, setBooking] = useState(false);
  const [success, setSuccess] = useState("");

  const fetchAppointments = () => {
    setLoading(true);
    API.get("/appointments/my")
      .then((res) => setAppointments(res.data))
      .catch(() => setError("Failed to load appointments"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchAppointments(); }, []);

  const handleBook = async (e) => {
    e.preventDefault();
    setBooking(true);
    setSuccess("");
    setError("");
    try {
      await API.post("/appointments", {
        appointmentDate: form.appointmentDate,
        timeSlot: form.timeSlot,
      });
      setSuccess("Appointment booked!");
      setForm({ appointmentDate: "", timeSlot: "" });
      fetchAppointments();
    } catch (err) {
      console.log("Full error:", err.response?.data);
      setError(JSON.stringify(err.response?.data) || "Failed to book appointment");
    } finally {
      setBooking(false);
    }
  };

  const inputStyle = {
    padding: "8px", marginRight: "8px", border: "1px solid #ccc",
    borderRadius: "4px", fontSize: "14px",
  };

  const statusColor = (s) => ({
    queued: "#fff3e0", waiting: "#e3f2fd",
    in_progress: "#f3e5f5", done: "#e8f5e9", skipped: "#fce4ec"
  }[s] || "#f5f5f5");

  return (
    <div>
      <Navbar />
      <div style={{ padding: "24px" }}>
        <h2>My Appointments</h2>

        {/* Book Form */}
        <div style={{ background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", marginBottom: "24px" }}>
          <h3>Book New Appointment</h3>
          {success && <p style={{ color: "green" }}>{success}</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}
          <form onSubmit={handleBook}>
            <label style={{ marginRight: "8px" }}>Date:</label>
            <input style={inputStyle} type="date" value={form.appointmentDate}
              onChange={(e) => setForm({ ...form, appointmentDate: e.target.value })} required />
            <label style={{ marginRight: "8px" }}>Time Slot:</label>
            <input style={inputStyle} type="text" placeholder="e.g. 10:00-10:15"
              value={form.timeSlot}
              onChange={(e) => setForm({ ...form, timeSlot: e.target.value })} required />
            <button type="submit" disabled={booking}
              style={{ padding: "8px 16px", background: "#1a1a2e", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
              {booking ? "Booking..." : "Book"}
            </button>
          </form>
        </div>

        {/* Appointments List */}
        <div style={{ background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
          {loading ? <p>Loading...</p> : appointments.length === 0 ? <p>No appointments found.</p> : (
            appointments.map((a) => (
              <div key={a.id || a._id} style={{
                padding: "14px", marginBottom: "10px", borderRadius: "6px",
                background: statusColor(a.status), border: "1px solid #e0e0e0"
              }}>
                <strong>📅 {a.appointmentDate}</strong> — {a.timeSlot}
                <span style={{ float: "right", fontWeight: "bold" }}>🔵 {a.status}</span>
                {a.queueToken && <p style={{ margin: "4px 0 0" }}>Token: #{a.queueToken}</p>}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}