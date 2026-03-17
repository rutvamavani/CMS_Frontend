import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import API from "../../api/axios";

export default function QueuePage() {
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const fetchQueue = () => {
    setLoading(true);
    API.get(`/queue?date=${date}`)
      .then((res) => setQueue(res.data))
      .catch(() => setError("Failed to load queue"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchQueue(); }, [date]);

  const updateStatus = async (id, status) => {
    try {
      await API.patch(`/queue/${id}`, { status });
      fetchQueue();
    } catch {
      alert("Failed to update status");
    }
  };

  const statusColors = {
    waiting: "#fff3e0", in_progress: "#e3f2fd",
    done: "#e8f5e9", skipped: "#fce4ec"
  };

  return (
    <div>
      <Navbar />
      <div style={{ padding: "24px" }}>
        <h2>Daily Queue</h2>
        <div style={{ marginBottom: "16px" }}>
          <label><strong>Date: </strong></label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
            style={{ padding: "6px", border: "1px solid #ccc", borderRadius: "4px" }} />
        </div>

        {loading && <p>Loading queue...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {!loading && queue.length === 0 && <p>No queue entries for this date.</p>}

        {queue.map((entry) => (
          <div key={entry.id || entry._id} style={{
            background: statusColors[entry.status] || "white",
            padding: "16px", marginBottom: "10px", borderRadius: "8px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.1)", display: "flex",
            justifyContent: "space-between", alignItems: "center"
          }}>
            <div>
              <strong>Token #{entry.token || "N/A"}</strong> — {entry.patientName || "Patient"}
              <p style={{ margin: "4px 0 0", color: "#555" }}>Status: {entry.status}</p>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              {entry.status === "waiting" && (
                <button onClick={() => updateStatus(entry.id || entry._id, "in-progress")}
                  style={{ padding: "6px 12px", background: "#1565c0", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                  Start
                </button>
              )}
              {entry.status === "in-progress" && (
                <button onClick={() => updateStatus(entry.id || entry._id, "done")}
                  style={{ padding: "6px 12px", background: "#2e7d32", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                  Done
                </button>
              )}
              {entry.status !== "done" && entry.status !== "skipped" && (
                <button onClick={() => updateStatus(entry.id || entry._id, "skipped")}
                  style={{ padding: "6px 12px", background: "#c62828", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                  Skip
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}