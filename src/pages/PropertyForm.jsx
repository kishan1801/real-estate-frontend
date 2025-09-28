// src/pages/PropertyForm.jsx
import React, { useState, useContext, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ImageUploader from "../components/ImageUploader";
import api from "../services/api";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import "../styles/form.css";
import BasicInfo from "./forms/BasicInfo";
import PropertyDetailsInfo from "./forms/PropertyDetailsInfo";
import GeneralInfo from "./forms/GeneralInfo";
import LocationInfo from "./forms/LocationInfo";
const initial = {
  propertyType: "",
  title: "",
  price: "",
  negotiable: false,
  totalArea: "",
  areaUnit: "sqft",
  contactName: "",
  contactMobile: "",
  email: "",
  city: "",
  address: "",
  owner: "",
};

export default function PropertyForm() {
  const { id } = useParams();
  const editMode = !!id;
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initial);
  const [imageKeys, setImageKeys] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [owners, setOwners] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user?.role === "agent") {
      api
        .get("/api/users?role=owner")
        .then((r) => setOwners(r.data.users || []))
        .catch(() => {});
    }
    if (user?.role === "owner") {
      setForm((f) => ({ ...f, owner: user.id || user._id }));
    }
  }, [user]);

  useEffect(() => {
    if (!editMode) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/api/properties/${id}`);
        if (cancelled) return;
        const p = res.data;
        setForm((d) => ({
          ...d,
          propertyType: p.propertyType || "",
          title: p.title || "",
          price: p.price || 0,
          negotiable: p.negotiable || false,
          totalArea: p.totalArea || "",
          areaUnit: p.areaUnit || "sqft",
          contactName: p.contactName || "",
          contactMobile: p.contactMobile || "",
          email: p.email || "",
          city: p.city || "",
          address: p.address || "",
          owner: p.owner?._id || p.owner || user?.id || user?._id || "",
        }));
        setImageKeys(Array.isArray(p.imageKeys) ? p.imageKeys : []);
        setImagePreviews(Array.isArray(p.images) ? p.images : []);
      } catch (err) {
        console.error("Failed load property:", err);
        setError("Failed to load property for edit");
      }
    })();
    return () => (cancelled = true);
  }, [editMode, id, user]);

  function update(k, v) {
    setForm((prev) => ({ ...prev, [k]: v }));
  }

  function onUploaded(uploaded) {
    if (!uploaded) return;
    const key = uploaded.key ?? uploaded;
    const url = uploaded.url ?? uploaded.signedUrl ?? uploaded.location ?? null;
    if (key) setImageKeys((prev) => [...prev, key]);
    else if (url) setImageKeys((prev) => [...prev, url]);
    setImagePreviews((prev) => [...prev, url || null]);
  }

  function removeImage(index) {
    setImageKeys((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  }

  async function submit() {
    setError("");
    try {
      const payload = { ...form, images: imageKeys };
      if (user?.role === "owner") payload.owner = user.id || user._id;

      if (editMode) await api.put(`/api/properties/${id}`, payload);
      else await api.post("/api/properties", payload);

      navigate("/");
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || "Save failed");
    }
  }

  return (
    <div className="min-h-screen d-flex">
      <Sidebar />
      <div className="flex-1 p-4">
        <Header onAdd={() => {}} />

        <div className="add-property-top">
          <div>
            <h3 className="mb-2">
              {editMode ? "Edit Property" : "Add New Property"}
            </h3>
            <small className="text-muted">Fill details to list property</small>
          </div>
        </div>

        <div className="card-glass max-w-4xl">
          <div className="form-stepper mb-4">
            <div className={`step ${step === 1 ? "active" : ""}`}>
              <span className="num">1</span>
              <span>Basic Info</span>
            </div>
            <div className={`step ${step === 2 ? "active" : ""}`}>
              <span className="num">2</span>
              <span>Property Detail</span>
            </div>
            <div className={`step ${step === 3 ? "active" : ""}`}>
              <span className="num">3</span>
              <span>General Info</span>
            </div>
            <div className={`step ${step === 4 ? "active" : ""}`}>
              <span className="num">4</span>
              <span>Location Info</span>
            </div>
          </div>

          <div className="form-grid">
            {step === 1 && <BasicInfo form={form} update={update} />}

            {step === 2 && <PropertyDetailsInfo form={form} update={update} />}

            {step === 3 && (
              <GeneralInfo
                form={form}
                update={update}
                user={user}
                owners={owners}
                onUploaded={onUploaded}
                imagePreviews={imagePreviews}
                removeImage={removeImage}
              />
            )}

            {step === 4 && <LocationInfo form={form} update={update} />}
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-cancel"
              onClick={() => (step > 1 ? setStep((s) => s - 1) : navigate(-1))}
            >
              Cancel
            </button>
            {step < 4 ? (
              <button
                type="button"
                className="btn btn-save"
                onClick={() => setStep((s) => Math.min(4, s + 1))}
              >
                Save & Continue
              </button>
            ) : (
              <button type="button" className="btn btn-save" onClick={submit}>
                {editMode ? "Save Changes" : "Add Property"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
