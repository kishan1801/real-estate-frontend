// src/pages/forms/LocationInfo.jsx
export default function LocationInfo({ form = {}, update = () => {} }) {
  return (
    <>
      <div>
        <label className="form-label">Email</label>
        <input
          type="email"
          className="form-control"
          value={form.email || ""}
          onChange={(e) => update("email", e.target.value)}
          placeholder="contact@example.com"
        />
      </div>

      <div>
        <label className="form-label">City</label>
        <input
          className="form-control"
          value={form.city || ""}
          onChange={(e) => update("city", e.target.value)}
          placeholder="City"
        />
      </div>

      <div>
        <label className="form-label">Area</label>
        <input
          className="form-control"
          value={form.area || ""}
          onChange={(e) => update("area", e.target.value)}
          placeholder="Area / locality"
        />
      </div>

      <div>
        <label className="form-label">Pincode</label>
        <input
          className="form-control"
          value={form.pincode || ""}
          onChange={(e) => update("pincode", e.target.value)}
          placeholder="Pincode / ZIP"
        />
      </div>

      <div>
        <label className="form-label">Address</label>
        <input
          className="form-control"
          value={form.address || ""}
          onChange={(e) => update("address", e.target.value)}
          placeholder="Street address"
        />
      </div>

      <div>
        <label className="form-label">Landmark</label>
        <input
          className="form-control"
          value={form.landmark || ""}
          onChange={(e) => update("landmark", e.target.value)}
          placeholder="Nearby landmark (optional)"
        />
      </div>

      <div>
        <label className="form-label">Latitude</label>
        <input
          type="number"
          step="any"
          className="form-control"
          value={form.latitude ?? ""}
          onChange={(e) => update("latitude", e.target.value)}
          placeholder="Latitude (e.g. 12.9716)"
        />
      </div>

      <div>
        <label className="form-label">Longitude</label>
        <input
          type="number"
          step="any"
          className="form-control"
          value={form.longitude ?? ""}
          onChange={(e) => update("longitude", e.target.value)}
          placeholder="Longitude (e.g. 77.5946)"
        />
      </div>
    </>
  );
}
