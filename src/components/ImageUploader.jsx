// src/components/ImageUploader.jsx
import React, { useEffect, useRef, useState } from "react";
import api from "../services/api";
import "../styles/uploader.css";

export default function ImageUploader({ onUploaded }) {
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [preview, setPreview] = useState(null);
  const objectUrlRef = useRef(null);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
    };
  }, []);

  async function handle(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setErr("");
    setLoading(true);

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    objectUrlRef.current = URL.createObjectURL(file);
    setPreview(objectUrlRef.current);

    try {
      const form = new FormData();
      form.append("file", file);

      const res = await api.post("/api/upload/single", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const key = res?.data?.key ?? null;
      const url = res?.data?.signedUrl ?? res?.data?.location ?? null;

      if (!key && !url) {
        const serverMsg =
          res?.data?.message || "No key or url returned from upload";
        throw new Error(serverMsg);
      }

      if (url) {
        if (objectUrlRef.current) {
          URL.revokeObjectURL(objectUrlRef.current);
          objectUrlRef.current = null;
        }
        setPreview(url);
      }

      if (typeof onUploaded === "function") onUploaded({ key, url });
    } catch (error) {
      console.error("Upload error:", error);
      const msg =
        error?.response?.data?.message || error.message || "Upload failed";
      setErr(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={handle}
        className="form-control"
        disabled={loading}
      />
      {loading && <div className="text-muted mt-1">Uploading...</div>}
      {err && <div className="text-danger mt-1">{err}</div>}
      {preview && (
        <div className="mt-2">
          <img
            src={preview}
            alt="preview"
            style={{ width: 120, height: 80, objectFit: "cover" }}
          />
        </div>
      )}
    </div>
  );
}
