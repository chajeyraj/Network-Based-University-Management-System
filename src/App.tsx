import React, { useState } from 'react';
import { LoginPage } from './components/auth/LoginPage';
import { LecturerPortal } from './components/lecturer/LecturerPortal';
export function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const handleLogin = () => {
    setIsAuthenticated(true);
  };
  const handleLogout = () => {
    setIsAuthenticated(false);
  };
  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }
  return <div className="w-full min-h-screen bg-gray-50">
      <LecturerPortal onLogout={handleLogout} />
    </div>;
}