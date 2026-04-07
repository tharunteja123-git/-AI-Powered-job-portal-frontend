import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import "./App.css";
import Dashboard from "./components/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import RecruiterDashboard from "./components/RecruiterDashboard";
import CandidateDashboard from "./components/CandidateDashboard";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  const token = localStorage.getItem("token");
  const user = token ? JSON.parse(localStorage.getItem("user")) : null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <Router>
      <div className="App">
        <nav>
          {!token ? (
            <>
              <Link to="/login">Login</Link> | <Link to="/register">Register</Link>
            </>
          ) : (
            <>
              {user?.role === "recruiter" && <Link to="/recruiter">Recruiter Dashboard</Link>}
              {user?.role === "candidate" && <Link to="/candidate">Candidate Dashboard</Link>}
              <button onClick={handleLogout}>Logout</button>
            </>
          )}
        </nav>

        <Routes>
          {/* Shared dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Role-based dashboards */}
          <Route
            path="/recruiter"
            element={
              <PrivateRoute role="recruiter">
                <RecruiterDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/candidate"
            element={
              <PrivateRoute role="candidate">
                <CandidateDashboard />
              </PrivateRoute>
            }
          />

          {/* Auth routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Default redirect */}
          <Route
            path="/"
            element={
              token ? (
                user?.role === "recruiter" ? <Navigate to="/recruiter" /> : <Navigate to="/candidate" />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
