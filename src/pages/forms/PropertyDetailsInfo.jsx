import React from "react";

const PropertyDetailsInfo = ({ form, update }) => {
  return (
    <>
      {/* Length */}
      <div>
        <label className="form-label">Length</label>
        <input
          className="form-control"
          value={form.length || ""}
          onChange={(e) => update("length", e.target.value)}
          placeholder="Enter length"
        />
      </div>

      {/* Breadth */}
      <div>
        <label className="form-label">Breadth</label>
        <input
          className="form-control"
          value={form.breadth || ""}
          onChange={(e) => update("breadth", e.target.value)}
          placeholder="Enter breadth"
        />
      </div>

      {/* Total Area */}
      <div>
        <label className="form-label">Total Area</label>
        <input
          className="form-control"
          value={form.totalArea || ""}
          onChange={(e) => update("totalArea", e.target.value)}
          placeholder="Enter total area"
        />
      </div>

      {/* Area Unit */}
      <div>
        <label className="form-label">Area Unit</label>
        <select
          className="form-select"
          value={form.areaUnit || ""}
          onChange={(e) => update("areaUnit", e.target.value)}
        >
          <option value="">Select Unit</option>
          <option value="sqft">Sqft</option>
          <option value="sqm">Sqm</option>
          <option value="acre">Acre</option>
        </select>
      </div>

      {/* BHK */}
      <div>
        <label className="form-label">BHK</label>
        <input
          className="form-control"
          value={form.bhk || ""}
          onChange={(e) => update("bhk", e.target.value)}
          placeholder="Enter BHK"
        />
      </div>

      {/* Floors */}
      <div>
        <label className="form-label">Floors</label>
        <input
          className="form-control"
          value={form.floors || ""}
          onChange={(e) => update("floors", e.target.value)}
          placeholder="Enter total floors"
        />
      </div>

      {/* Attached */}
      <div>
        <label className="form-label">Attached</label>
        <select
          className="form-select"
          value={form.attached || ""}
          onChange={(e) => update("attached", e.target.value)}
        >
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      {/* Western Toilet */}
      <div>
        <label className="form-label">Western Toilet</label>
        <select
          className="form-select"
          value={form.westernToilet || ""}
          onChange={(e) => update("westernToilet", e.target.value)}
        >
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      {/* Furnished */}
      <div>
        <label className="form-label">Furnished</label>
        <select
          className="form-select"
          value={form.furnished || ""}
          onChange={(e) => update("furnished", e.target.value)}
        >
          <option value="">Select</option>
          <option value="fully">Fully Furnished</option>
          <option value="semi">Semi Furnished</option>
          <option value="no">Not Furnished</option>
        </select>
      </div>

      {/* Car Parking */}
      <div>
        <label className="form-label">Car Parking</label>
        <select
          className="form-select"
          value={form.carParking || ""}
          onChange={(e) => update("carParking", e.target.value)}
        >
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      {/* Lift */}
      <div>
        <label className="form-label">Lift</label>
        <select
          className="form-select"
          value={form.lift || ""}
          onChange={(e) => update("lift", e.target.value)}
        >
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      {/* Facing */}
      <div>
        <label className="form-label">Facing</label>
        <select
          className="form-select"
          value={form.facing || ""}
          onChange={(e) => update("facing", e.target.value)}
        >
          <option value="">Select Direction</option>
          <option value="east">East</option>
          <option value="west">West</option>
          <option value="north">North</option>
          <option value="south">South</option>
        </select>
      </div>

      {/* Electricity */}
      <div>
        <label className="form-label">Electricity</label>
        <select
          className="form-select"
          value={form.electricity || ""}
          onChange={(e) => update("electricity", e.target.value)}
        >
          <option value="">Select</option>
          <option value="full">Full Day</option>
          <option value="partial">Partial</option>
        </select>
      </div>
    </>
  );
};

export default PropertyDetailsInfo;
