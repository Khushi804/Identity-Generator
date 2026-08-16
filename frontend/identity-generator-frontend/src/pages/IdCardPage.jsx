// import { useState } from "react";
// import { Search, Printer, ArrowLeft, CheckSquare, Square, Users, IdCard } from "lucide-react";
// import { studentApi, resolveImageUrl } from "../api/client";
// import { useSchool, SCHOOL_ID } from "../context/SchoolContext";

// const MEDIUMS = ["English", "Semi-English", "Marathi"];
// const STANDARDS = ["Playgroup","Nursery","Junior Kg","Senior Kg","First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth","Left"];
// const DIVISIONS = ["A", "B", "C", "D"];

// function initials(name = "") {
//   return name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
// }
// function formatDob(iso) {
//   if (!iso) return "—";
//   const d = new Date(iso);
//   if (Number.isNaN(d.getTime())) return iso;
//   return d.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" });
// }

// // Renders the student's photo if it loads; falls back to initials if
// // there's no photoUrl at all, OR if the URL is set but fails to load
// // (wrong path, file missing on backend, etc). Tracks failure per-instance
// // so a bad URL doesn't just leave a blank gap.
// function StudentPhoto({ student, className, fallbackClassName }) {
//   const [failed, setFailed] = useState(false);
//   const url = resolveImageUrl(student.photoUrl);

//   if (!url || failed) {
//     return <div className={fallbackClassName}>{initials(student.name)}</div>;
//   }
//   return (
//     <img
//       className={className}
//       src={url}
//       alt=""
//       onError={() => setFailed(true)}
//     />
//   );
// }

// export default function IdCardPage() {
//   const { school } = useSchool();
//   const [filters, setFilters] = useState({ medium: "English", standard: "First", division: "A" });
//   const [students, setStudents] = useState([]);
//   const [searched, setSearched] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [selectedIds, setSelectedIds] = useState(new Set());
//   const [view, setView] = useState("list");
//   const [printStudents, setPrintStudents] = useState([]);
//   const [generating, setGenerating] = useState(false);
//   const [error, setError] = useState(null);

//   const allSelected = students.length > 0 && selectedIds.size === students.length;

//   async function handleSearch() {
//     setLoading(true);
//     setSearched(true);
//     setSelectedIds(new Set());
//     setError(null);
//     try {
//       setStudents(await studentApi.filter({
//         schoolId: SCHOOL_ID,
//         medium: filters.medium.toUpperCase(),
//         standard: filters.standard.toUpperCase(),
//         division: filters.division.toUpperCase(),
//       }));
//     } catch (err) {
//       setError(err.message || "Could not load students.");
//       setStudents([]);
//     } finally {
//       setLoading(false);
//     }
//   }

//   function toggleSelect(id) {
//     setSelectedIds((prev) => {
//       const next = new Set(prev);
//       next.has(id) ? next.delete(id) : next.add(id);
//       return next;
//     });
//   }
//   function toggleSelectAll() {
//     setSelectedIds(allSelected ? new Set() : new Set(students.map((s) => s.id)));
//   }

//   async function handleGenerate() {
//     if (selectedIds.size === 0) return;
//     setGenerating(true);
//     setError(null);
//     try {
//       setPrintStudents(await studentApi.details([...selectedIds]));
//       setView("print");
//     } catch (err) {
//       setError(err.message || "Could not load student details.");
//     } finally {
//       setGenerating(false);
//     }
//   }

//   if (view === "print") {
//     return (
//       <div className="page">
//         <div className="print-toolbar">
//           <button className="btn-ghost" onClick={() => setView("list")}>
//             <ArrowLeft size={14} /> Back to list
//           </button>
//           <button className="btn-primary" onClick={() => window.print()}>
//             <Printer size={14} /> Print {printStudents.length} Card{printStudents.length > 1 ? "s" : ""}
//           </button>
//         </div>
//         <div className="card-grid">
//           {printStudents.map((s) => (
//             <div className="id-card" key={s.id}>
//               <div className="id-card-head">
//                 <div className="id-card-year">{school.academicYear}</div>
//                 <div className="id-card-affil">Affiliation No. {school.affiliationNo}</div>
//                 <div className="id-card-school display">{school.name}</div>
//                 <div className="id-card-tagline">{school.tagline}</div>
//               </div>
//               <div className="id-card-photo-wrap">
//                 <StudentPhoto student={s} className="id-card-photo" fallbackClassName="id-card-photo-fallback" />
//               </div>
//               <div className="id-card-body">
//                 <div className="id-card-name">{s.name}</div>
//                 <div className="id-card-rows">
//                   <div className="id-card-row"><div className="k">Enroll No</div><div className="v">{s.enrollNo}</div></div>
//                   <div className="id-card-row"><div className="k">Class</div><div className="v">{filters.standard} · {filters.division}</div></div>
//                   <div className="id-card-row"><div className="k">D.O.B.</div><div className="v">{formatDob(s.dob)}</div></div>
//                   <div className="id-card-row"><div className="k">Phone</div><div className="v">{s.phone}</div></div>
//                   {s.address && <div className="id-card-row"><div className="k">Address</div><div className="v">{s.address}</div></div>}
//                 </div>
//                 <div className="id-card-foot">
//                   <div className="id-card-sign"><div className="line" />Principal Sign.</div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="page">
//       <div className="filter-card">
//         <div className="filter-title"><Search size={14} /> Find Students</div>
//         <div className="filter-group">
//           <div className="filter-label">Medium</div>
//           <div className="pill-row">
//             {MEDIUMS.map((m) => (
//               <button key={m} className={`pill ${filters.medium === m ? "active" : ""}`} onClick={() => setFilters({ ...filters, medium: m })}>{m}</button>
//             ))}
//           </div>
//         </div>
//         <div className="filter-group">
//           <div className="filter-label">Standard</div>
//           <div className="pill-row">
//             {STANDARDS.map((s) => (
//               <button key={s} className={`pill ${filters.standard === s ? "active" : ""}`} onClick={() => setFilters({ ...filters, standard: s })}>{s}</button>
//             ))}
//           </div>
//         </div>
//         <div className="filter-group">
//           <div className="filter-label">Division</div>
//           <div className="pill-row">
//             {DIVISIONS.map((d) => (
//               <button key={d} className={`pill ${filters.division === d ? "active" : ""}`} onClick={() => setFilters({ ...filters, division: d })}>{d}</button>
//             ))}
//           </div>
//         </div>
//         <div className="search-row">
//           <button className="btn-primary" onClick={handleSearch} disabled={loading}>
//             <Search size={14} /> {loading ? "Searching…" : "Search Students"}
//           </button>
//         </div>
//       </div>

//       {error && <div className="banner error">{error}</div>}

//       <div className="list-card">
//         <div className="list-header">
//           <div className="list-header-title">
//             <Users size={15} /> Student List {students.length > 0 && <span className="count-chip">{students.length}</span>}
//           </div>
//         </div>
//         {!searched ? (
//           <div className="empty-state"><Search size={28} /><div>Choose a medium, standard and division, then search.</div></div>
//         ) : students.length === 0 ? (
//           <div className="empty-state"><Users size={28} /><div>No students found for this selection.</div></div>
//         ) : (
//           <table>
//             <thead>
//               <tr>
//                 <th style={{ width: 36 }}>
//                   <span className="checkbox-cell" onClick={toggleSelectAll}>{allSelected ? <CheckSquare size={16} /> : <Square size={16} />}</span>
//                 </th>
//                 <th>Photo</th>
//                 <th>Roll No.</th><th>Enroll No.</th><th>Name</th><th>Date of Birth</th>
//               </tr>
//             </thead>
//             <tbody>
//               {students.map((s) => (
//                 <tr key={s.id} className={selectedIds.has(s.id) ? "selected" : ""}>
//                   <td><span className="checkbox-cell" onClick={() => toggleSelect(s.id)}>{selectedIds.has(s.id) ? <CheckSquare size={16} /> : <Square size={16} />}</span></td>
//                   <td><StudentPhoto student={s} className="avatar" fallbackClassName="avatar-fallback" /></td>
//                   <td className="mono muted-cell">{s.rollNo}</td>
//                   <td className="mono muted-cell">{s.enrollNo}</td>
//                   <td className="student-name">{s.name}</td>
//                   <td className="muted-cell">{formatDob(s.dob)}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>

//       {selectedIds.size > 0 && (
//         <div className="float-bar">
//           <span>{selectedIds.size} student{selectedIds.size > 1 ? "s" : ""} selected</span>
//           <button className="btn-generate" onClick={handleGenerate} disabled={generating}>
//             <IdCard size={15} /> {generating ? "Preparing…" : "Generate ID Cards"}
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }



import { useState } from "react";
import { Search, Printer, ArrowLeft, CheckSquare, Square, Users, IdCard } from "lucide-react";
import { studentApi, resolveImageUrl } from "../api/client";
import { useSchool } from "../context/SchoolContext";

const MEDIUMS = ["English", "Semi-English", "Marathi"];
const STANDARDS = ["Playgroup","Nursery","Junior Kg","Senior Kg","First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth","Left"];
const DIVISIONS = ["A", "B", "C", "D"];

const TEMPLATES = [
  { id: "lanyard", label: "Classic Lanyard", swatch: "linear-gradient(135deg, #2E5C8A, #16264A)" },
  { id: "navy", label: "Compact Navy", swatch: "#16264A" },
  { id: "minimal", label: "Minimal Accent", swatch: "linear-gradient(135deg, #C98A2C, #2E5C8A)" },
];

function initials(name = "") {
  return name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}
function formatDob(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" });
}

// Renders a photo if it loads; falls back to initials if there's no url,
// or if the url fails to load (wrong path, missing file, etc).
function Photo({ student, className, fallbackClassName }) {
  const [failed, setFailed] = useState(false);
  const url = resolveImageUrl(student.photoUrl);
  if (!url || failed) {
    return <div className={fallbackClassName}>{initials(student.name)}</div>;
  }
  return <img className={className} src={url} alt="" onError={() => setFailed(true)} />;
}

function Signature({ school, lineClassName, imgClassName }) {
  const url = resolveImageUrl(school.principalSignatureUrl);
  if (!url) return <div className={lineClassName} />;
  return <img className={imgClassName} src={url} alt="Principal signature" />;
}

// ---- Template: Classic Lanyard (matches the physical ID-card reference) ----
function LanyardCard({ s, school, classLabel }) {
  return (
    <div className="tpl-lanyard-wrap">
      <div className="tpl-lanyard-clip" />
      <div className="tpl-lanyard">
        <div className="tpl-lanyard-header">
          <div className="tpl-lanyard-badge">
            {resolveImageUrl(school.logoUrl) ? (
              <img src={resolveImageUrl(school.logoUrl)} alt="" />
            ) : (
              <span className="tpl-lanyard-badge-fallback">{initials(school.name || "SC")}</span>
            )}
          </div>
          <div className="tpl-lanyard-school">{school.name || "School Name"}</div>
          {school.affiliationNo && <div className="tpl-lanyard-sub">Affiliation No. {school.affiliationNo}</div>}
          {school.address && <div className="tpl-lanyard-addr">{school.address}</div>}
          {(school.phone1 || school.phone2) && (
            <div className="tpl-lanyard-phone">
              Phone: {[school.phone1, school.phone2].filter(Boolean).join(" / ")}
            </div>
          )}
        </div>

        <div className="tpl-lanyard-photo-wrap">
          <Photo student={s} className="tpl-lanyard-photo" fallbackClassName="tpl-lanyard-photo-fallback" />
        </div>

        <div className="tpl-lanyard-body">
          <div className="tpl-lanyard-student-name">{s.name}</div>
          <div className="tpl-lanyard-rows">
            <div className="tpl-lanyard-row"><div className="k">Enroll No</div><div className="v">{s.enrollNo}</div></div>
             <div className="tpl-lanyard-row"><div className="k">Class</div><div className="v">{classLabel}</div></div>
          
            <div className="tpl-lanyard-row"><div className="k">D.O.B.</div><div className="v">{formatDob(s.dob)}</div></div>
            <div className="tpl-lanyard-row"><div className="k">Contact No.</div><div className="v">{s.phone || "—"}</div></div>
            {s.address && <div className="tpl-lanyard-row"><div className="k">Address</div><div className="v">{s.address}</div></div>}
          </div>
          <div className="tpl-lanyard-foot">
            {/* <div className="tpl-lanyard-class">Class : {classLabel}</div> */}
            <div className="tpl-lanyard-sign">
              <Signature school={school} lineClassName="tpl-lanyard-sign-line" imgClassName="tpl-lanyard-sign-img" />
              Principal Sign.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---- Template: Compact Navy (original design) ----
function NavyCard({ s, school, classLabel }) {
  return (
    <div className="id-card">
      <div className="id-card-head">
        <div className="id-card-year">{school.academicYear}</div>
        {school.affiliationNo && <div className="id-card-affil">Affiliation No. {school.affiliationNo}</div>}
        <div className="id-card-school display">{school.name || "School Name"}</div>
      </div>
      <div className="id-card-photo-wrap">
        <Photo student={s} className="id-card-photo" fallbackClassName="id-card-photo-fallback" />
      </div>
      <div className="id-card-body">
        <div className="id-card-name">{s.name}</div>
        <div className="id-card-rows">
          <div className="id-card-row"><div className="k">Enroll No</div><div className="v">{s.enrollNo}</div></div>
          <div className="id-card-row"><div className="k">Class</div><div className="v">{classLabel}</div></div>
          <div className="id-card-row"><div className="k">D.O.B.</div><div className="v">{formatDob(s.dob)}</div></div>
          <div className="id-card-row"><div className="k">Phone</div><div className="v">{s.phone || "—"}</div></div>
          {s.address && <div className="id-card-row"><div className="k">Address</div><div className="v">{s.address}</div></div>}
        </div>
        <div className="id-card-foot">
          <div className="id-card-sign">
            <Signature school={school} lineClassName="line" imgClassName="id-card-sign-img" />
            Principal Sign.
          </div>
        </div>
      </div>
    </div>
  );
}

// ---- Template: Minimal Accent (horizontal, fast to print) ----
function MinimalCard({ s, school, classLabel }) {
  return (
    <div className="tpl-minimal">
      <div className="tpl-minimal-accent" />
      <div className="tpl-minimal-body">
        <Photo student={s} className="tpl-minimal-photo" fallbackClassName="tpl-minimal-photo-fallback" />
        <div className="tpl-minimal-info">
          <div className="tpl-minimal-school">{school.name || "School Name"}</div>
          <div className="tpl-minimal-name">{s.name}</div>
          <div className="tpl-minimal-rows">
            <div><b>Enroll</b>{s.enrollNo}</div>
            <div><b>Class</b>{classLabel}</div>
            <div><b>D.O.B.</b>{formatDob(s.dob)}</div>
            <div><b>Phone</b>{s.phone || "—"}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TemplateCard({ template, ...props }) {
  if (template === "lanyard") return <LanyardCard {...props} />;
  if (template === "minimal") return <MinimalCard {...props} />;
  return <NavyCard {...props} />;
}

export default function IdCardPage() {
  const { school } = useSchool();
  const [filters, setFilters] = useState({ medium: "English", standard: "First", division: "A" });
  const [students, setStudents] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [view, setView] = useState("list");
  const [printStudents, setPrintStudents] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [template, setTemplate] = useState("lanyard");

  const allSelected = students.length > 0 && selectedIds.size === students.length;
  const classLabel = `${filters.standard} · ${filters.division}`;

  async function handleSearch() {
    console.log("handleSearch fired", { schoolId: school.id, filters });
    setLoading(true);
    setSearched(true);
    setSelectedIds(new Set());
    setError(null);

    try {
      setStudents(await studentApi.filter({
        schoolId: school.id,
        medium: filters.medium.toUpperCase(),
        standard: filters.standard.toUpperCase(),
        division: filters.division.toUpperCase(),
      }));
    } catch (err) {
      setError(err.message || "Could not load students.");
      setStudents([]);
    } finally {
      setLoading(false);
    }
  }

  function toggleSelect(id) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }
  function toggleSelectAll() {
    setSelectedIds(allSelected ? new Set() : new Set(students.map((s) => s.id)));
  }

  async function handleGenerate() {
    if (selectedIds.size === 0) return;
    setGenerating(true);
    setError(null);
    try {
      setPrintStudents(await studentApi.details([...selectedIds]));
      setView("print");
    } catch (err) {
      setError(err.message || "Could not load student details.");
    } finally {
      setGenerating(false);
    }
  }

  if (view === "print") {
    return (
      <div className="page">
        <div className="print-toolbar">
          <button className="btn-ghost" onClick={() => setView("list")}>
            <ArrowLeft size={14} /> Back to list
          </button>

          <div className="template-picker">
            <span className="template-picker-label">Card Style</span>
            {TEMPLATES.map((t) => (
              <button
                key={t.id}
                className={`template-swatch ${template === t.id ? "active" : ""}`}
                onClick={() => setTemplate(t.id)}
                type="button"
              >
                <span className="swatch-dot" style={{ background: t.swatch }} />
                {t.label}
              </button>
            ))}
          </div>

          <button className="btn-primary" onClick={() => window.print()}>
            <Printer size={14} /> Print {printStudents.length} Card{printStudents.length > 1 ? "s" : ""}
          </button>
        </div>

        <div className={`card-grid tpl-${template}-grid`}>
          {printStudents.map((s) => (
            <TemplateCard key={s.id} template={template} s={s} school={school} classLabel={classLabel} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="filter-card">
        <div className="filter-title"><Search size={14} /> Find Students</div>
        <div className="filter-group">
          <div className="filter-label">Medium</div>
          <div className="pill-row">
            {MEDIUMS.map((m) => (
              <button key={m} className={`pill ${filters.medium === m ? "active" : ""}`} onClick={() => setFilters({ ...filters, medium: m })}>{m}</button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <div className="filter-label">Standard</div>
          <div className="pill-row">
            {STANDARDS.map((s) => (
              <button key={s} className={`pill ${filters.standard === s ? "active" : ""}`} onClick={() => setFilters({ ...filters, standard: s })}>{s}</button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <div className="filter-label">Division</div>
          <div className="pill-row">
            {DIVISIONS.map((d) => (
              <button key={d} className={`pill ${filters.division === d ? "active" : ""}`} onClick={() => setFilters({ ...filters, division: d })}>{d}</button>
            ))}
          </div>
        </div>
        <div className="search-row">
          <button className="btn-primary" onClick={handleSearch} disabled={loading}>
            <Search size={14} /> {loading ? "Searching…" : "Search Students"}
          </button>
        </div>
      </div>

      {error && <div className="banner error">{error}</div>}

      <div className="list-card">
        <div className="list-header">
          <div className="list-header-title">
            <Users size={15} /> Student List {students.length > 0 && <span className="count-chip">{students.length}</span>}
          </div>
        </div>
        {!searched ? (
          <div className="empty-state"><Search size={28} /><div>Choose a medium, standard and division, then search.</div></div>
        ) : students.length === 0 ? (
          <div className="empty-state"><Users size={28} /><div>No students found for this selection.</div></div>
        ) : (
          <table>
            <thead>
              <tr>
                <th style={{ width: 36 }}>
                  <span className="checkbox-cell" onClick={toggleSelectAll}>{allSelected ? <CheckSquare size={16} /> : <Square size={16} />}</span>
                </th>
                <th>Photo</th>
                <th>Roll No.</th><th>Enroll No.</th><th>Name</th><th>Date of Birth</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id} className={selectedIds.has(s.id) ? "selected" : ""}>
                  <td><span className="checkbox-cell" onClick={() => toggleSelect(s.id)}>{selectedIds.has(s.id) ? <CheckSquare size={16} /> : <Square size={16} />}</span></td>
                  <td><Photo student={s} className="avatar" fallbackClassName="avatar-fallback" /></td>
                  <td className="mono muted-cell">{s.rollNo}</td>
                  <td className="mono muted-cell">{s.enrollNo}</td>
                  <td className="student-name">{s.name}</td>
                  <td className="muted-cell">{formatDob(s.dob)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selectedIds.size > 0 && (
        <div className="float-bar">
          <span>{selectedIds.size} student{selectedIds.size > 1 ? "s" : ""} selected</span>
          <button className="btn-generate" onClick={handleGenerate} disabled={generating}>
            <IdCard size={15} /> {generating ? "Preparing…" : "Generate ID Cards"}
          </button>
        </div>
      )}
    </div>
  );
}