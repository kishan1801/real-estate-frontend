// frontend/src/pages/PropertyDetail.jsx
import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import Loader from "../components/Loader";
import { AuthContext } from "../contexts/AuthContext";
import ImageUploader from "../components/ImageUploader";

export default function PropertyDetail() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/api/properties/${id}`)
      .then((r) => setP(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  async function refresh() {
    setLoading(true);
    try {
      const r = await api.get(`/api/properties/${id}`);
      setP(r.data);
    } finally {
      setLoading(false);
    }
  }

  const isOwner =
    user &&
    (user.role === "admin" ||
      String(user.id) === String(p?.owner?._id || p?.owner));

  async function handleReplaceImage(url) {
    if (!p) return;
    try {
      const updated = await api.put(`/api/properties/${p._id}`, {
        images: [url],
      });
      setP(updated.data);
    } catch (err) {
      console.error("Replace image failed", err);
      alert("Failed to replace image");
    }
  }

  if (loading)
    return (
      <div className="min-h-screen d-flex">
        <Sidebar />
        <main className="flex-1 p-4">
          <Loader />
        </main>
      </div>
    );

  if (!p)
    return (
      <div className="min-h-screen d-flex">
        <Sidebar />
        <main className="flex-1 p-4">Not found</main>
      </div>
    );

  return (
    <div className="min-h-screen d-flex">
      <Sidebar />
      <main className="flex-1 p-4">
        <h2>
          {p.title || p.propertyType}{" "}
          <small className="text-muted">({p.ppdId})</small>
        </h2>

        <div className="mb-4 d-flex gap-2">
          {(p.images || []).length === 0 ? (
            <div
              style={{
                width: 240,
                height: 160,
                background: "#f1f5f9",
                borderRadius: 8,
              }}
            />
          ) : (
            p.images.map((u, i) => (
              <div
                key={i}
                style={{
                  width: 240,
                  height: 160,
                  overflow: "hidden",
                  borderRadius: 8,
                }}
              >
                <img
                  src={u}
                  alt={`img-${i}`}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            ))
          )}
        </div>

        <div className="card-glass p-4 max-w-3xl">
          <p>
            <strong>Price:</strong> {p.price}
          </p>
          <p>
            <strong>Area:</strong> {p.totalArea} {p.areaUnit}
          </p>
          <p>
            <strong>Contact:</strong> {p.contactName || p.owner?.name} -{" "}
            {p.contactMobile || p.owner?.phone}
          </p>
          <p>
            <strong>Address:</strong> {p.address}, {p.area}, {p.city}
          </p>

          {isOwner && (
            <div style={{ marginTop: 16 }}>
              <h5>Replace Image</h5>
              <ImageUploader onUploaded={(url) => handleReplaceImage(url)} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
