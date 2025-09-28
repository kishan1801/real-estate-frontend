import React from "react";

const BasicInfo = ({ form, update }) => {
  if (!form || typeof update !== "function") {
    return null;
  }

  return (
    <>
      <div>
        <label className="label form-label">Property Type</label>
        <select
          className="control form-select"
          value={form.propertyType || ""}
          onChange={(e) => update("propertyType", e.target.value)}
        >
          <option value="">Select</option>
          <option>House</option>
          <option>Plot</option>
          <option>Flat</option>
        </select>
      </div>

      <div>
        <label className="label form-label">Negotiable</label>
        <select
          className="control form-select"
          value={
            form.negotiable ? "true" : form.negotiable === false ? "false" : ""
          }
          onChange={(e) => update("negotiable", e.target.value === "true")}
        >
          <option value="">Select Negotiable</option>
          <option value="true">Yes</option>
          <option value="false">No</option>
        </select>
      </div>

      <div>
        <label className="label form-label">Price</label>
        <input
          className="control form-control"
          value={form.price ?? ""}
          onChange={(e) => update("price", e.target.value)}
          placeholder="Example: 10000"
        />
      </div>

      <div>
        <label className="label form-label">Ownership</label>
        <select
          className="control form-select"
          value={form.ownership || ""}
          onChange={(e) => update("ownership", e.target.value)}
        >
          <option value="">Select Ownership</option>
          <option value="Freehold">Freehold</option>
          <option value="Leasehold">Leasehold</option>
          <option value="Cooperative">Cooperative</option>
        </select>
      </div>

      <div>
        <label className="label form-label">Bank Loan</label>
        <select
          className="control form-select"
          value={form.bankLoan || ""}
          onChange={(e) => update("bankLoan", e.target.value)}
        >
          <option value="">Select Bank Loan</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
          <option value="Partial">Partial</option>
        </select>
      </div>

      <div>
        <label className="label form-label">Property Age</label>
        <select
          className="control form-select"
          value={form.propertyAge || ""}
          onChange={(e) => update("propertyAge", e.target.value)}
        >
          <option value="">Select Property Age</option>
          <option value="New">New</option>
          <option value="0-5">0 - 5 years</option>
          <option value="5-10">5 - 10 years</option>
          <option value="10+">10+ years</option>
        </select>
      </div>

      <div>
        <label className="label form-label">Property Approved</label>
        <select
          className="control form-select"
          value={form.propertyApproved || ""}
          onChange={(e) => update("propertyApproved", e.target.value)}
        >
          <option value="">Select Approval</option>
          <option value="Approved">Approved</option>
          <option value="NotApproved">Not Approved</option>
          <option value="Pending">Pending</option>
        </select>
      </div>

      <div>
        <label className="label form-label">Property Description</label>
        <input
          className="control form-control"
          value={form.description || ""}
          onChange={(e) => update("description", e.target.value)}
          rows={4}
          placeholder="Describe the property..."
        />
      </div>
    </>
  );
};

export default BasicInfo;
