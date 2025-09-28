// src/components/PropertyTable.jsx
import React from "react";
import PropertyRow from "./PropertyRow";
import "../styles/table.css";

export default function PropertyTable({ data = [], onDelete }) {
  return (
    <div className="table-responsive card-glass p-3">
      <table className="table table-borderless align-middle mb-0">
        <thead className="table-head">
          <tr>
            <th className="fw-medium">PPD ID</th>
            <th className="fw-medium">Images</th>
            <th className="fw-medium">Type</th>
            <th className="fw-medium">Contact</th>
            <th className="fw-medium">Area</th>
            <th className="fw-medium">Views</th>
            <th className="fw-medium">Status</th>
            <th className="fw-medium">Days Left</th>
            <th className="fw-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={9} className="text-center text-muted py-4">
                No properties found
              </td>
            </tr>
          ) : (
            data.map((p) => (
              <PropertyRow key={p._id} item={p} onDelete={onDelete} />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
