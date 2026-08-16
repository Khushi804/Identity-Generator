import { useState } from "react";
import { UploadCloud, FileSpreadsheet } from "lucide-react";
import { studentApi } from "../api/client";
import { useSchool } from "../context/SchoolContext";

export default function BatchUploadPage() {
  const { school } = useSchool();
  const [file, setFile] = useState(null);
  const [academicYear, setAcademicYear] = useState(school.academicYear);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    setError(null);
    setResult(null);
    try {
      const data = await studentApi.batchUpload(file, school.id, academicYear);
      setResult(data);
    } catch (err) {
      setError(err.message || "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="page">
      <div className="page-head">
        <h1 className="display">
          <UploadCloud size={18} /> Batch Upload
        </h1>
        <p>Columns expected: enrollNo, rollNo, name, dob (dd/mm/yyyy), phone, address, medium, standard, division.</p>
      </div>

      <form className="form-card" onSubmit={handleUpload}>
        <div className="form-grid">
          <div className="field">
            <label>Academic Year</label>
            <input value={academicYear} onChange={(e) => setAcademicYear(e.target.value)} />
          </div>
          <div className="field" style={{ gridColumn: "span 2" }}>
            <label>Excel File (.xlsx)</label>
            <input type="file" accept=".xlsx,.xls" onChange={(e) => setFile(e.target.files[0])} />
          </div>
        </div>
        <div className="search-row">
          <button className="btn-primary" disabled={!file || uploading}>
            <FileSpreadsheet size={14} /> {uploading ? "Uploading…" : "Upload & Save"}
          </button>
        </div>
      </form>

      {error && <div className="banner error">{error}</div>}

      {result && (
        <div className="list-card" style={{ marginTop: 20 }}>
          <div className="list-header">
            <div className="list-header-title">Upload Result</div>
            <div>
              <span className="count-chip good">{result.successCount} saved</span>
              {result.failureCount > 0 && <span className="count-chip bad">{result.failureCount} failed</span>}
            </div>
          </div>
          {result.failedRows?.length > 0 && (
            <table>
              <thead>
                <tr><th>Row</th><th>Reason</th></tr>
              </thead>
              <tbody>
                {result.failedRows.map((r) => (
                  <tr key={r.rowNumber}>
                    <td className="mono">{r.rowNumber}</td>
                    <td>{r.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}