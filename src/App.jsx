import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Home from './pages/client/Home';
import Reservation from './pages/client/Reservation';
import Dashboard from './pages/establishment/Dashboard';
import Reservations from './pages/establishment/Reservations';
import ScanQR from './pages/establishment/ScanQR';
import AdminDashboard from './pages/admin/AdminDashboard';
import AuthProvider from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/reservation" element={<Reservation />} />
            <Route path="/client/home" element={<Home />} />
            <Route path="/client/reservation" element={<Reservation />} />
            <Route path="/establishment/dashboard" element={<Dashboard />} />
            <Route path="/establishment/reservations" element={<Reservations />} />
            <Route path="/establishment/scan" element={<ScanQR />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
