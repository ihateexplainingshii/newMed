import { BrowserRouter as Router, Routes, Route ,Navigate,Link } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import RegisterSuccessPage from "./pages/RegisterSuccessPage";
import CompleteProfilePage from "./features/auth/components/CompleteProfilePage";
import UnauthorizedPage from "./pages/UnauthorizedPage";
import ProtectedRoute from "./features/auth/components/layout/ProtectedRoute";
import { Toaster } from "react-hot-toast";
import Appointments from "./features/doctor/components/Appointments";
import DoctorDashboardPage from "./features/doctor/hooks/DoctorDashboardPage";
import Patients from "./features/doctor/components/patients";
import Prescriptions from "./features/doctor/components/prescriptionPage";
import Messages from "./features/doctor/components/MessagePage";
import VideoConsultation from "./features/doctor/components/ConsultationPage";
import Analytics from "./features/doctor/components/AnalyticsPage";
import DrugDatabase from "./features/doctor/components/DrugDatabase";
import SettingsPage from "./features/doctor/components/SettingsPage";

const PatientDashboard = () => <div>Patient Dashboard Content</div>;
const ReceptionistDashboard = () => <div>Receptionist Dashboard Content</div>;
const HospitalAdminDashboard = () => <div>Hospital Admin Dashboard Content</div>;
const SystemAdminDashboard = () => <div>System Admin Dashboard Content</div>;

const LandingPage = () => (
  <div className="text-center p-8">
    <h1>Welcome to Telemedicine Rwanda!</h1>
    <p>Please <Link to="/login" className="text-blue-600 hover:underline">login</Link> or <Link to="/register" className="text-blue-600 hover:underline">register</Link>.</p>
  </div>
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/register-success" element={<RegisterSuccessPage />} />
          <Route path="/complete-profile" element={<CompleteProfilePage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />

          <Route
            path="/patient/dashboard"
            element={
              <ProtectedRoute roles={["PATIENT"]}>
                <PatientDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/doctor/dashboard"
            element={
              <ProtectedRoute roles={["DOCTOR"]}>
                <DoctorDashboardPage />
              </ProtectedRoute>
            }
            />
          <Route
            path="/doctor/appointments"
            element={
              <ProtectedRoute roles={["DOCTOR"]}>
                <Appointments />
              </ProtectedRoute>
            }
            />
          <Route
            path="/doctor/patients"
            element={
              <ProtectedRoute roles={["DOCTOR"]}>
                <Patients />
              </ProtectedRoute>
            }
            />
          <Route
            path="/doctor/prescriptions"
            element={
              <ProtectedRoute roles={["DOCTOR"]}>
                <Prescriptions />
              </ProtectedRoute>
            }
            />
          <Route
            path="/doctor/messages"
            element={
              <ProtectedRoute roles={["DOCTOR"]}>
                <Messages />
              </ProtectedRoute>
            }
            />
          <Route
            path="/doctor/consultations"
            element={
              <ProtectedRoute roles={["DOCTOR"]}>
                <VideoConsultation />
              </ProtectedRoute>
            }
            />
          <Route
            path="/doctor/analytics"
            element={
              <ProtectedRoute roles={["DOCTOR"]}>
                <Analytics />
              </ProtectedRoute>
            }
            />
          <Route
            path="/doctor/drugs"
            element={
              <ProtectedRoute roles={["DOCTOR"]}>
                <DrugDatabase />
              </ProtectedRoute>
            }
            />
          <Route
            path="/doctor/settings"
            element={
              <ProtectedRoute roles={["DOCTOR"]}>
                <SettingsPage />
              </ProtectedRoute>
            }
            />

          <Route
            path="/receptionist/dashboard"
            element={
              <ProtectedRoute roles={["RECEPTIONIST"]}>
                <ReceptionistDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hospital-admin/dashboard"
            element={
              <ProtectedRoute roles={["HOSPITAL_ADMIN"]}>
                <HospitalAdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/system-admin/dashboard"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                <SystemAdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
