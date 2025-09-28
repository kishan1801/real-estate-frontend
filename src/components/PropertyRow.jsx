// src/components/PropertyRow.jsx
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import "../styles/row.css";
import { FaRegEye } from "react-icons/fa";
import { MdModeEditOutline } from "react-icons/md";
import { MdDelete } from "react-icons/md";

export default function PropertyRow({ item, onDelete }) {
  const { user } = useContext(AuthContext);

  const ownerId = item.owner?._id || item.owner;
  const canEdit =
    user && (user.role === "admin" || String(user.id) === String(ownerId));
  const canDelete = canEdit;

  const thumb =
    Array.isArray(item.images) && item.images.length ? item.images[0] : null;
  const contact = item.contactName || item.owner?.name || "—";
  const contactMobile = item.contactMobile || item.owner?.phone || "—";

  return (
    <tr>
      <td style={{ width: 120 }} className="align-middle">
        {item.ppdId ?? "—"}
      </td>
      <td className="align-middle">
        <div className="thumb">
          {thumb ? (
            <img
              src={thumb}
              alt="thumb"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <div style={{ width: 36, height: 24, background: "#e6eef7" }} />
          )}
        </div>
      </td>
      <td className="align-middle">{item.propertyType ?? "-"}</td>
      <td className="align-middle">
        <div>{contact}</div>
        <small className="text-muted">{contactMobile}</small>
      </td>
      <td className="align-middle">{item.totalArea ?? "-"}</td>
      <td className="align-middle">
        {String(item.views ?? 0).padStart(2, "0")}
      </td>
      <td className="align-middle">
        <span
          className={`badge ${
            item.status === "Sold"
              ? "rounded-pill text-bg-success"
              : "rounded-pill text-bg-info"
          }`}
        >
          {item.status ?? "Unsold"}
        </span>
      </td>
      <td className="align-middle">
        {String(item.daysLeft ?? 0).padStart(2, "0")}
      </td>
      <td className="align-middle">
        <Link
          className="btn btn-sm btn-outline-secondary me-2"
          to={`/properties/${item._id}`}
        >
          <FaRegEye />
        </Link>

        {canEdit ? (
          <>
            <Link
              className="btn btn-sm btn-outline-primary ms-1"
              to={`/properties/${item._id}/edit`}
            >
              <MdModeEditOutline />
            </Link>
            <button
              className="btn btn-sm btn-outline-danger ms-1"
              onClick={() => onDelete && onDelete(item._id)}
            >
              <MdDelete />
            </button>
          </>
        ) : (
          <span className="ms-2 text-muted" style={{ fontSize: 12 }}>
            {user && user.role === "agent" ? "Agent view" : ""}
          </span>
        )}
      </td>
    </tr>
  );
}
