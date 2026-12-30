import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import GigMetricApp from './GigMetricApp';
import Login from './Auth/Login';
import Register from './Auth/Register';
import Dashboard from './Dashboard';
import ProtectedRoute from './utils/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      <Route path="/" element={<GigMetricApp />} />
    </Routes>
  );
}

export default App;