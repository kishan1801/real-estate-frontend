// src/pages/Dashboard.jsx
import React, { useEffect, useState, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import PropertyTable from "../components/PropertyTable";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import socket from "../services/socket";
import "../styles/dashboard.css";

export default function Dashboard() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const fetchProps = useCallback(async () => {
    const res = await api.get("/api/properties?limit=200");
    return Array.isArray(res.data?.properties)
      ? res.data.properties
      : res.data || [];
  }, []);

  const load = useCallback(
    async (q = "") => {
      setLoading(true);
      setError("");
      try {
        const all = await fetchProps();
        if (q && q.trim()) {
          const ql = q.trim().toLowerCase();
          const filtered = all.filter(
            (p) =>
              String(p.ppdId || "")
                .toLowerCase()
                .includes(ql) ||
              String(p.city || "")
                .toLowerCase()
                .includes(ql)
          );
          setProperties(filtered);
        } else {
          setProperties(all);
        }
      } catch (err) {
        console.error("Load failed", err);
        setError("Failed to load properties");
      } finally {
        setLoading(false);
      }
    },
    [fetchProps]
  );

  useEffect(() => {
    load();
  }, [load]);

  // real-time updates for views
  useEffect(() => {
    if (!socket.connected) socket.connect();

    const onGlobal = (data) => {
      if (!data || !data.id) return;
      setProperties((prev) =>
        prev.map((p) => (p._id === data.id ? { ...p, views: data.views } : p))
      );
    };

    socket.on("viewUpdatedGlobal", onGlobal);
    return () => void socket.off("viewUpdatedGlobal", onGlobal);
  }, []);

  async function handleDelete(id) {
    if (!id) return;
    if (!window.confirm("Delete this property? This action cannot be undone."))
      return;

    try {
      await api.delete(`/api/properties/${id}`);
      setProperties((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      const serverMsg =
        err?.response?.data?.message || err?.message || "Delete failed";
      alert(serverMsg);
    }
  }

  return (
    <div className="min-h-screen d-flex">
      <Sidebar />
      <div className="flex-1 p-4" style={{ flex: 1 }}>
        <Header onAdd={() => navigate("/properties/new")} />

        <div className="mb-3 d-flex gap-2 align-items-center">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search PPD ID or city"
            className="form-control"
            style={{ maxWidth: 360 }}
          />
          <button
            className="btn btn-outline-secondary"
            onClick={() => load(query)}
          >
            Search
          </button>
          <button
            className="btn btn-outline-primary"
            onClick={() => {
              setQuery("");
              load();
            }}
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <Loader />
        ) : error ? (
          <div className="alert alert-danger">{error}</div>
        ) : (
          <PropertyTable data={properties} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
}
