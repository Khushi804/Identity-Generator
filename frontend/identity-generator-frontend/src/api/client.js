const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080/api";
export const API_ORIGIN = API_BASE.replace(/\/api\/?$/, "");

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Request failed: ${res.status}`);
  }
  const contentType = res.headers.get("content-type") || "";
  return contentType.includes("application/json") ? res.json() : res.text();
}



export const studentApi = {
  // create: (student) => request(`/students`, { method: "POST", body: JSON.stringify(student) }),
    create: async (student, photoFile) => {
    const form = new FormData();
    form.append("student", new Blob([JSON.stringify(student)], { type: "application/json" }));
    if (photoFile) form.append("photo", photoFile);
    const res = await fetch(`${API_BASE}/students`, { method: "POST", body: form });
    if (!res.ok) throw new Error(await res.text().catch(() => "Request failed"));
    return res.json();
  },
  filter: (params) => request(`/students/filter?${new URLSearchParams(params)}`),
  details: (ids) => request(`/students/details?ids=${ids.join(",")}`),
  batchUpload: async (file, schoolId, academicYear) => {
    const form = new FormData();
    form.append("file", file);
    form.append("schoolId", schoolId);
    form.append("academicYear", academicYear);
    const res = await fetch(`${API_BASE}/students/batch-upload`, { method: "POST", body: form });
    if (!res.ok) throw new Error(await res.text().catch(() => "Upload failed"));
    return res.json();
  },
};


export function resolveImageUrl(path) {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  return `${API_ORIGIN}${path}`;
}


export const schoolApi = {
  get: (id) => request(`/schools/${id}`),
  list: () => request(`/schools`),
  save: async (payload, logoFile, signatureFile) => {
    const form = new FormData();
    form.append("school", new Blob([JSON.stringify(payload)], { type: "application/json" }));
    if (logoFile) form.append("logo", logoFile);
    if (signatureFile) form.append("signature", signatureFile);
    const res = await fetch(`${API_BASE}/schools`, { method: "POST", body: form });
    if (!res.ok) throw new Error(await res.text().catch(() => "Request failed"));
    return res.json();
  },
};