import { createContext, useContext, useEffect, useState } from "react";
import { schoolApi } from "../api/client";

const STORAGE_KEY = "activeSchoolId";

const DEFAULT_SCHOOL = {
  id: null,
  name: "",
  affiliationNo: "",
  address: "",
  phone1: "",
  phone2: "",
  academicYear: "2026-27",
  logoUrl: null,
  principalSignatureUrl: null,
};

const SchoolContext = createContext(null);

export function SchoolProvider({ children }) {
  const [school, setSchool] = useState(DEFAULT_SCHOOL);
  const [schools, setSchools] = useState([]);
  const [loaded, setLoaded] = useState(false);

  async function refreshList() {
    try {
      const list = await schoolApi.list();
      setSchools(list);
      return list;
    } catch {
      return [];
    }
  }

  useEffect(() => {
    (async () => {
      const list = await refreshList();
      const storedId = localStorage.getItem(STORAGE_KEY);
      const activeId = storedId ? Number(storedId) : (list[0]?.id ?? null);
      if (activeId) {
        try {
          const data = await schoolApi.get(activeId);
          setSchool({ ...DEFAULT_SCHOOL, ...data });
          localStorage.setItem(STORAGE_KEY, String(activeId));
        } catch {
          setSchool(DEFAULT_SCHOOL);
        }
      }
      setLoaded(true);
    })();
  }, []);

  // Updates the CURRENTLY active school. Requires one to already exist.
  async function saveSchool(updated, logoFile, signatureFile) {
    if (!school.id) throw new Error("No active school selected — register one first.");
    const saved = await schoolApi.save({ id: school.id, ...updated }, logoFile, signatureFile);
    setSchool((prev) => ({ ...prev, ...updated, ...saved }));
    await refreshList();
    return saved;
  }

  // ALWAYS creates a brand-new school row, then switches the app to it.
  async function registerSchool(newSchoolData, logoFile, signatureFile) {
    const saved = await schoolApi.save({ id: null, ...newSchoolData }, logoFile, signatureFile);
    setSchool({ ...DEFAULT_SCHOOL, ...saved });
    localStorage.setItem(STORAGE_KEY, String(saved.id));
    await refreshList();
    return saved;
  }

  async function switchSchool(id) {
    const data = await schoolApi.get(id);
    setSchool({ ...DEFAULT_SCHOOL, ...data });
    localStorage.setItem(STORAGE_KEY, String(id));
  }

  return (
    <SchoolContext.Provider value={{ school, schools, saveSchool, registerSchool, switchSchool, loaded }}>
      {children}
    </SchoolContext.Provider>
  );
}

export function useSchool() {
  return useContext(SchoolContext);
}