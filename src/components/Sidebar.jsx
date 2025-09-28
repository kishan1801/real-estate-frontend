// src/components/Sidebar.jsx
import React from "react";
import { Link } from "react-router-dom";
import RealEstateLogo from "../assets/RE-logo.png";
import "../styles/sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar-custom d-flex flex-column p-3">
      <div className="custom-logo" id="logo">
        <img src={RealEstateLogo} alt="Logo" className="custom-sidebar-logo" />
      </div>

      <nav className="nav flex-column">
        <Link className="nav-link" to="/">
          <span className="icon">🏠</span> Property
        </Link>
        <Link className="nav-link" to="/assistance">
          <span className="icon">🔔</span> Assistance
        </Link>
        <Link className="nav-link" to="/received">
          <span className="icon">📥</span> Received Interest
        </Link>
        <Link className="nav-link" to="/sent">
          <span className="icon">📤</span> Sent Interest
        </Link>
        <Link className="nav-link" to="/views">
          <span className="icon">👁️</span> Property Views
        </Link>
        <Link className="nav-link" to="/tariff">
          <span className="icon">💳</span> Tariff Plan
        </Link>
      </nav>

      <div className="mt-auto">
        <small className="text-muted">© {new Date().getFullYear()}</small>
      </div>
    </aside>
  );
}
