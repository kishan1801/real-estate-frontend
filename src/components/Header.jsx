// src/components/Header.jsx
import React, { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { logout } from "../services/auth";
import "../styles/header.css";

export default function Header({ onAdd }) {
  const { user, refreshUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    refreshUser();
    navigate("/login");
  };

  return (
    <div className="page-header d-flex align-items-center justify-content-between mb-3">
      <div>
        <h2 className="h5 mb-0">Properties</h2>
        <small className="text-muted">Manage listings</small>
      </div>

      <div className="d-flex align-items-center gap-2">
        {user && (user.role === "owner" || user.role === "agent") && (
          <button className="btn btn-brand" onClick={onAdd}>
            + Add Property
          </button>
        )}

        {user ? (
          <div className="d-flex align-items-center gap-2">
            <div className="text-end me-2">
              <div className="fw-bold">{user.name}</div>
              <div className="small text-muted">{user.role}</div>
            </div>
            <button
              className="btn btn-outline-secondary"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            className="btn btn-outline-secondary"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        )}
      </div>
    </div>
  );
}
