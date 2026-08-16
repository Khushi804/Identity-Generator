import { NavLink, Outlet } from "react-router-dom";
import { IdCard, UserPlus, UploadCloud, School } from "lucide-react";
import { useSchool } from "../context/SchoolContext";

export default function Layout() {
  const { school } = useSchool();

  return (
    <div className="erp-root">
      <div className="topbar">
        <div className="topbar-left">
          <div className="topbar-badge">
            <IdCard size={20} />
          </div>
          <div>
            <div className="topbar-title display">Student Records</div>
            <div className="topbar-sub">
              {school.name || "No school registered yet"} · {school.academicYear}
            </div>
          </div>
        </div>
      </div>

      <nav className="tab-nav">
        <NavLink to="/school-setup" className={({ isActive }) => `tab-link ${isActive ? "active" : ""}`}>
          <School size={14} /> School Setup
        </NavLink>
        <NavLink to="/enroll" className={({ isActive }) => `tab-link ${isActive ? "active" : ""}`}>
          <UserPlus size={14} /> Enrollment
        </NavLink>
        <NavLink to="/batch-upload" className={({ isActive }) => `tab-link ${isActive ? "active" : ""}`}>
          <UploadCloud size={14} /> Batch Upload
        </NavLink>
        <NavLink to="/id-cards" className={({ isActive }) => `tab-link ${isActive ? "active" : ""}`}>
          <IdCard size={14} /> ID Cards
        </NavLink>
      </nav>

      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}