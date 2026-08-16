import { useEffect, useState } from "react";
import { School, ImagePlus, PenTool, Save, Plus } from "lucide-react";
import { useSchool } from "../context/SchoolContext";
import { resolveImageUrl } from "../api/client";

const EMPTY_FORM = {
  name: "", affiliationNo: "", address: "", phone1: "", phone2: "", academicYear: "2026-27",
};

export default function SchoolRegistrationPage() {
  const { school, schools, saveSchool, registerSchool, switchSchool, loaded } = useSchool();
  const [form, setForm] = useState(EMPTY_FORM);
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [signatureFile, setSignatureFile] = useState(null);
  const [signaturePreview, setSignaturePreview] = useState(null);
  const [status, setStatus] = useState(null);
  const [saving, setSaving] = useState(false);
  const [mode, setMode] = useState("edit"); // 'edit' active school, or 'new'

  useEffect(() => {
    if (!loaded || mode !== "edit") return;
    setForm({
      name: school.name || "",
      affiliationNo: school.affiliationNo || "",
      address: school.address || "",
      phone1: school.phone1 || "",
      phone2: school.phone2 || "",
      academicYear: school.academicYear || "2026-27",
    });
  }, [loaded, school, mode]);

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  function startNewSchool() {
    setMode("new");
    setForm(EMPTY_FORM);
    setLogoFile(null);
    setLogoPreview(null);
    setSignatureFile(null);
    setSignaturePreview(null);
    setStatus(null);
  }

  function handleLogoChange(e) {
    const file = e.target.files[0] || null;
    setLogoFile(file);
    setLogoPreview(file ? URL.createObjectURL(file) : null);
  }
  function handleSignatureChange(e) {
    const file = e.target.files[0] || null;
    setSignatureFile(file);
    setSignaturePreview(file ? URL.createObjectURL(file) : null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      setStatus({ type: "error", message: "School name is required." });
      return;
    }
    setSaving(true);
    setStatus(null);
    try {
      if (mode === "new") {
        await registerSchool(form, logoFile, signatureFile);
        setStatus({ type: "success", message: `${form.name} registered as a new school.` });
        setMode("edit");
      } else {
        await saveSchool(form, logoFile, signatureFile);
        setStatus({ type: "success", message: "School details updated." });
      }
      setLogoFile(null);
      setSignatureFile(null);
    } catch (err) {
      setStatus({ type: "error", message: err.message || "Could not save school details." });
    } finally {
      setSaving(false);
    }
  }

  const currentLogo = logoPreview || (mode === "edit" ? resolveImageUrl(school.logoUrl) : null);
  const currentSignature = signaturePreview || (mode === "edit" ? resolveImageUrl(school.principalSignatureUrl) : null);

  return (
    <div className="page">
      <div className="page-head">
        <h1 className="display">
          <School size={18} /> School Registration
        </h1>
        <p>This information appears on every ID card printed for the selected school.</p>
      </div>

      {schools.length > 0 && (
        <div className="school-switcher">
          <label>Active School</label>
          <select
            value={mode === "edit" ? (school.id || "") : ""}
            onChange={(e) => { setMode("edit"); switchSchool(Number(e.target.value)); }}
          >
            {schools.map((s) => (
              <option key={s.id} value={s.id}>{s.name} (id: {s.id})</option>
            ))}
          </select>
          <button type="button" className="btn-ghost" onClick={startNewSchool}>
            <Plus size={14} /> Register New School
          </button>
        </div>
      )}

      {status && <div className={`banner ${status.type}`}>{status.message}</div>}

      <form className="form-card" onSubmit={handleSubmit}>
        {mode === "new" && (
          <div className="banner" style={{ background: "var(--gold-light)", color: "#8A5D14" }}>
            Filling out a brand-new school — saving will create a new record with its own id.
          </div>
        )}
        <div className="form-grid">
          <div className="field" style={{ gridColumn: "span 2" }}>
            <label>School Name *</label>
            <input value={form.name} onChange={(e) => update("name", e.target.value)} required />
          </div>
          <div className="field">
            <label>Affiliation No.</label>
            <input value={form.affiliationNo} onChange={(e) => update("affiliationNo", e.target.value)} />
          </div>
          <div className="field">
            <label>Academic Year</label>
            <input value={form.academicYear} onChange={(e) => update("academicYear", e.target.value)} />
          </div>
          <div className="field" style={{ gridColumn: "span 2" }}>
            <label>Address</label>
            <input value={form.address} onChange={(e) => update("address", e.target.value)} />
          </div>
          <div className="field">
            <label>Phone 1</label>
            <input value={form.phone1} onChange={(e) => update("phone1", e.target.value)} />
          </div>
          <div className="field">
            <label>Phone 2</label>
            <input value={form.phone2} onChange={(e) => update("phone2", e.target.value)} />
          </div>
        </div>

        <div className="upload-row">
          <div className="upload-box">
            <div className="upload-label"><ImagePlus size={14} /> School Logo</div>
            <div className="upload-preview logo-preview">
              {currentLogo ? <img src={currentLogo} alt="Logo preview" /> : <span>No logo yet</span>}
            </div>
            <input type="file" accept="image/*" onChange={handleLogoChange} />
          </div>
          <div className="upload-box">
            <div className="upload-label"><PenTool size={14} /> Principal's Signature</div>
            <div className="upload-preview signature-preview">
              {currentSignature ? <img src={currentSignature} alt="Signature preview" /> : <span>No signature yet</span>}
            </div>
            <input type="file" accept="image/*" onChange={handleSignatureChange} />
          </div>
        </div>

        <div className="search-row">
          <button type="submit" className="btn-primary" disabled={saving}>
            <Save size={14} /> {saving ? "Saving…" : mode === "new" ? "Register School" : "Save School Details"}
          </button>
        </div>
      </form>
    </div>
  );
}