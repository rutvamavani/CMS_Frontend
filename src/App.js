import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import PatientDashboard from "./pages/patient/PatientDashboard";
import MyAppointments from "./pages/patient/MyAppointments";
import QueuePage from "./pages/receptionist/QueuePage";
import DoctorQueue from "./pages/doctor/DoctorQueue";
import AddPrescription from "./pages/doctor/AddPrescription";
import ProtectedRoute from "./components/ProtectedRoute";
import { getUser } from "./utils/auth";

function RoleRedirect() {
  const user = getUser();
  if (!user) return <Navigate to="/login" />;
  if (user.role === "admin") return <Navigate to="/admin/dashboard" />;
  if (user.role === "patient") return <Navigate to="/patient/dashboard" />;
  if (user.role === "receptionist") return <Navigate to="/receptionist/queue" />;
  if (user.role === "doctor") return <Navigate to="/doctor/queue" />;
  return <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoleRedirect />} />
        <Route path="/login" element={<Login />} />

        {/* Admin */}
        <Route path="/admin/dashboard" element={
          <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute role="admin"><ManageUsers /></ProtectedRoute>
        } />

        {/* Patient */}
        <Route path="/patient/dashboard" element={
          <ProtectedRoute role="patient"><PatientDashboard /></ProtectedRoute>
        } />
        <Route path="/patient/appointments" element={
          <ProtectedRoute role="patient"><MyAppointments /></ProtectedRoute>
        } />

        {/* Receptionist */}
        <Route path="/receptionist/queue" element={
          <ProtectedRoute role="receptionist"><QueuePage /></ProtectedRoute>
        } />

        {/* Doctor */}
        <Route path="/doctor/queue" element={
          <ProtectedRoute role="doctor"><DoctorQueue /></ProtectedRoute>
        } />
        <Route path="/doctor/prescription/:appointmentId" element={
          <ProtectedRoute role="doctor"><AddPrescription /></ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}