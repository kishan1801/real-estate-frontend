// src/components/Loader.jsx
import React from "react";

export default function Loader({ text = "Loading..." }) {
  return (
    <div className="d-flex align-items-center justify-content-center p-4">
      <div className="spinner-border me-2" role="status" />
      <div className="text-muted">{text}</div>
    </div>
  );
}
