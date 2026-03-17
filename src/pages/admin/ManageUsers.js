import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import API from "../../api/axios";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ 
  name: "", 
  email: "", 
  password: "", 
  role: "patient" 
});
  const [creating, setCreating] = useState(false);
  const [success, setSuccess] = useState("");

  const fetchUsers = () => {
    setLoading(true);
    API.get("/admin/users")
      .then((res) => setUsers(res.data))
      .catch(() => setError("Failed to load users"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreating(true);
    setSuccess("");
    setError("");
    try {
        await API.post("/admin/users", {
            name: form.name,
            email: form.email,
            password: form.password,
            role: form.role,
            clinicId: JSON.parse(localStorage.getItem("user"))?.clinicId
        });
      setSuccess("User created successfully!");
      setForm({ name: "", email: "", password: "", role: "patient" });
      fetchUsers();
    } catch (err) {
      console.log("Full error:", err.response?.data);
        setError(err.response?.data?.message || JSON.stringify(err.response?.data) || "Failed to create user");
    } finally {
      setCreating(false);
    }
  };

  const inputStyle = {
    padding: "8px", marginRight: "8px", border: "1px solid #ccc",
    borderRadius: "4px", fontSize: "14px",
  };

  const tableStyle = { width: "100%", borderCollapse: "collapse", marginTop: "16px" };
  const thTd = { padding: "10px 12px", textAlign: "left", borderBottom: "1px solid #eee" };

  return (
    <div>
      <Navbar />
      <div style={{ padding: "24px" }}>
        <h2>Manage Users</h2>

        {/* Create User Form */}
        <div style={{ background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", marginBottom: "24px" }}>
          <h3>Create New User</h3>
          {success && <p style={{ color: "green" }}>{success}</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}
          <form onSubmit={handleCreate}>
            <input style={inputStyle} placeholder="Name" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input style={inputStyle} type="email" placeholder="Email" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <input style={inputStyle} type="password" placeholder="Password" value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            <select style={inputStyle} value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
              <option value="receptionist">Receptionist</option>
            </select>
            <button type="submit" disabled={creating}
              style={{ padding: "8px 16px", background: "#1a1a2e", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
              {creating ? "Creating..." : "Create User"}
            </button>
          </form>
        </div>

        {/* Users List */}
        <div style={{ background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
          <h3>All Users</h3>
          {loading ? <p>Loading...</p> : (
            <table style={tableStyle}>
              <thead style={{ background: "#f5f5f5" }}>
                <tr>
                  <th style={thTd}>Name</th>
                  <th style={thTd}>Email</th>
                  <th style={thTd}>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id || u._id}>
                    <td style={thTd}>{u.name}</td>
                    <td style={thTd}>{u.email}</td>
                    <td style={thTd}>
                      <span style={{
                        padding: "2px 8px", borderRadius: "12px", fontSize: "12px",
                        background: u.role === "doctor" ? "#e3f2fd" : u.role === "admin" ? "#fce4ec" : "#e8f5e9",
                        color: u.role === "doctor" ? "#1565c0" : u.role === "admin" ? "#c62828" : "#2e7d32",
                      }}>{u.role}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}