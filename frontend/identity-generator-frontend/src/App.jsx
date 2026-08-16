import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import SchoolRegistrationPage from "./pages/SchoolRegistrationPage";
import EnrollmentPage from "./pages/EnrollmentPage";
import BatchUploadPage from "./pages/BatchUploadPage";
import IdCardPage from "./pages/IdCardPage";
import { SchoolProvider } from "./context/SchoolContext";
import "./styles/global.css";

export default function App() {
  return (
    <SchoolProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/school-setup" replace />} />
            <Route path="/school-setup" element={<SchoolRegistrationPage />} />
            <Route path="/enroll" element={<EnrollmentPage />} />
            <Route path="/batch-upload" element={<BatchUploadPage />} />
            <Route path="/id-cards" element={<IdCardPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SchoolProvider>
  );
}