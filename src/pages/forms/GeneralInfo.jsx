import React from "react";
import ImageUploader from "../../components/ImageUploader";

const GeneralInfo = ({
  form = {},
  update = () => {},
  user = null,
  owners = [],
  onUploaded = () => {},
  imagePreviews = [],
  removeImage = () => {},
}) => {
  return (
    <>
      <div>
        <label className="form-label">Contact Name</label>
        <input
          className="form-control"
          value={form.contactName || ""}
          onChange={(e) => update("contactName", e.target.value)}
          placeholder="Contact person name"
        />
      </div>

      <div>
        <label className="form-label">Contact Mobile</label>
        <input
          className="form-control"
          value={form.contactMobile || ""}
          onChange={(e) => update("contactMobile", e.target.value)}
          placeholder="Mobile number"
        />
      </div>

      <div>
        <label className="form-label">Posted By</label>
        <select
          className="form-select"
          value={form.postedBy || ""}
          onChange={(e) => update("postedBy", e.target.value)}
        >
          <option value="">Select</option>
          <option value="owner">Owner</option>
          <option value="agent">Agent</option>
          <option value="broker">Broker</option>
        </select>
      </div>

      <div>
        <label className="form-label">Sale Type</label>
        <select
          className="form-select"
          value={form.saleType || ""}
          onChange={(e) => update("saleType", e.target.value)}
        >
          <option value="">Select</option>
          <option value="sale">Sale</option>
          <option value="rent">Rent</option>
          <option value="lease">Lease</option>
        </select>
      </div>

      <div>
        <label className="form-label">Featured Package</label>
        <select
          className="form-select"
          value={form.featuredPackage || ""}
          onChange={(e) => update("featuredPackage", e.target.value)}
        >
          <option value="">Select package</option>
          <option value="basic">Basic</option>
          <option value="premium">Premium</option>
          <option value="featured">Featured</option>
        </select>
      </div>

      <div>
        <label className="form-label">PPD Package</label>
        <select
          className="form-select"
          value={form.ppdPackage || ""}
          onChange={(e) => update("ppdPackage", e.target.value)}
        >
          <option value="">Select PPD package</option>
          <option value="none">None</option>
          <option value="silver">Silver</option>
          <option value="gold">Gold</option>
        </select>
      </div>

      {user?.role === "agent" && (
        <div className="full">
          <label className="form-label">Assign Owner</label>
          <select
            className="form-select"
            value={form.owner || ""}
            onChange={(e) => update("owner", e.target.value)}
          >
            <option value="">Select owner</option>
            {Array.isArray(owners) &&
              owners.map((o) => (
                <option key={o._id} value={o._id}>
                  {o.name} ({o.email})
                </option>
              ))}
          </select>
        </div>
      )}

      <div className="full">
        <label className="form-label">Upload Images</label>
        <ImageUploader onUploaded={onUploaded} />
        <div className="d-flex flex-wrap gap-2 mt-2">
          {Array.isArray(imagePreviews) && imagePreviews.length === 0 && (
            <div className="text-muted">No images uploaded</div>
          )}

          {imagePreviews.map((u, i) => (
            <div
              key={i}
              style={{
                width: 120,
                height: 80,
                overflow: "hidden",
                borderRadius: 6,
                marginRight: 8,
                position: "relative",
              }}
            >
              {u ? (
                <img
                  src={u}
                  alt={`preview-${i}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    background: "#f1f5f9",
                  }}
                />
              )}

              <button
                type="button"
                onClick={() => removeImage(i)}
                style={{
                  position: "absolute",
                  top: 4,
                  right: 4,
                  border: "none",
                  background: "rgba(0,0,0,0.6)",
                  color: "#fff",
                  borderRadius: 4,
                  padding: "2px 6px",
                  cursor: "pointer",
                }}
                title="Remove"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default GeneralInfo;
