import { useState } from "react";
import { UserPlus } from "lucide-react";
import { studentApi } from "../api/client";
import { useSchool} from "../context/SchoolContext";

const MEDIUMS = ["English", "Semi-English", "Marathi"];
const STANDARDS = ["Playgroup","Nursery","Junior Kg","Senior Kg","First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth","Left"];
const DIVISIONS = ["A", "B", "C", "D"];

const EMPTY_FORM = {
  enrollNo: "", rollNo: "", name: "", dob: "", phone: "", address: "",
  medium: "English", standard: "First", division: "A",
};

export default function EnrollmentPage() {
  const { school } = useSchool();
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.enrollNo.trim()) {
      setStatus({ type: "error", message: "Name and Enroll No are required." });
      return;
    }
    setSubmitting(true);
    setStatus(null);
    try {
      // await studentApi.create({ ...form, schoolId: SCHOOL_ID, academicYear: school.academicYear });
      await studentApi.create(
  {
    ...form,
    medium: form.medium.toUpperCase(),
    standard: form.standard.toUpperCase(),
    division: form.division.toUpperCase(),
    schoolId: school.id,
    academicYear: school.academicYear,
  },
  photoFile
);
      setStatus({ type: "success", message: `${form.name} enrolled successfully.` });
      setForm(EMPTY_FORM);
    } catch (err) {
      setStatus({ type: "error", message: err.message || "Could not save student." });
    } finally {
      setSubmitting(false);
    }
  }


  const [photoFile, setPhotoFile] = useState(null);
const [photoPreview, setPhotoPreview] = useState(null);

function handlePhotoChange(e) {
  const file = e.target.files[0] || null;
  setPhotoFile(file);
  setPhotoPreview(file ? URL.createObjectURL(file) : null);
}

  return (
    <div className="page">
      <div className="page-head">
        <h1 className="display">
          <UserPlus size={18} /> New Student Enrollment
        </h1>
        <p>Only the fields needed for the ID card are collected here.</p>
      </div>

      {status && <div className={`banner ${status.type}`}>{status.message}</div>}

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="field">
            <label>Enroll No *</label>
            <input value={form.enrollNo} onChange={(e) => update("enrollNo", e.target.value)} required />
          </div>
          <div className="field">
            <label>Roll No</label>
            <input value={form.rollNo} onChange={(e) => update("rollNo", e.target.value)} />
          </div>
          <div className="field" style={{ gridColumn: "span 2" }}>
            <label>Full Name *</label>
            <input value={form.name} onChange={(e) => update("name", e.target.value)} required />
          </div>
          <div className="field">
            <label>Date of Birth</label>
            <input type="date" value={form.dob} onChange={(e) => update("dob", e.target.value)} />
          </div>
          <div className="field">
            <label>Contact Phone</label>
            <input value={form.phone} onChange={(e) => update("phone", e.target.value)} />
          </div>
          <div className="field" style={{ gridColumn: "span 2" }}>
            <label>Address</label>
            <input value={form.address} onChange={(e) => update("address", e.target.value)} />
          </div>

           <div className="field" style={{ gridColumn: "span 2" }}>
  <label>Student Photo</label>
  <input type="file" accept="image/*" onChange={handlePhotoChange} />
  {photoPreview && (
    <img src={photoPreview} alt="preview"
      style={{ width: 64, height: 64, borderRadius: 8, marginTop: 8, objectFit: "cover" }} />
  )}
</div>
        </div>

        <div className="filter-group">
          <div className="filter-label">Medium</div>
          <div className="pill-row">
            {MEDIUMS.map((m) => (
              <button type="button" key={m} className={`pill ${form.medium === m ? "active" : ""}`} onClick={() => update("medium", m)}>
                {m}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <div className="filter-label">Standard</div>
          <div className="pill-row">
            {STANDARDS.map((s) => (
              <button type="button" key={s} className={`pill ${form.standard === s ? "active" : ""}`} onClick={() => update("standard", s)}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <div className="filter-label">Division</div>
          <div className="pill-row">
            {DIVISIONS.map((d) => (
              <button type="button" key={d} className={`pill ${form.division === d ? "active" : ""}`} onClick={() => update("division", d)}>
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="search-row">
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? "Saving…" : "Save Student"}
          </button>
        </div>
      </form>
    </div>
  );
}