import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './Login';
import Employee from './Employee';
import Department from './Department';
import Salary from './Salary';
import Reports from './Reports';
import './index.css';

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const navigate = useNavigate();

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    navigate('/');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  if (!user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation Bar */}
      <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <div className="font-bold text-xl">EPMS</div>
              <div className="hidden md:flex space-x-6">
                <Link to="/" className="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium transition">
                  Employee
                </Link>
                <Link to="/department" className="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium transition">
                  Department
                </Link>
                <Link to="/salary" className="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium transition">
                  Salary
                </Link>
                <Link to="/reports" className="hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium transition">
                  Reports
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm">Welcome, {user.username}!</span>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-sm font-medium transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-8">
        <Routes>
          <Route path="/" element={<Employee />} />
          <Route path="/department" element={<Department />} />
          <Route path="/salary" element={<Salary />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </main>
    </div>
  );
}

function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

export default AppWrapper;
