import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Components
import Navbar from './components/Navbar';
import Slideshow from './components/Slideshow';
import AdminLayout from './components/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './contexts/AuthContext';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Patient Pages
import PatientDashboard from './pages/patient/PatientDashboard';
import BookAppointment from './pages/patient/BookAppointment';
import MyAppointments from './pages/patient/MyAppointments';

// Doctor Pages
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import MySchedule from './pages/doctor/MySchedule';
import Patients from './pages/doctor/Patients';

// Nurse Pages
import NurseDashboard from './pages/nurse/NurseDashboard';
import PatientCare from './pages/nurse/PatientCare';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageDoctors from './pages/admin/ManageDoctors';
import ManagePatients from './pages/admin/ManagePatients';
import ViewAppointments from './pages/admin/ViewAppointments';
import ManageUsers from './pages/admin/ManageUsers'; // Keep for now

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Non-admin Routes - Show Navbar */}
        <Route path="/" element={
          <>
            <Navbar />
            <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
              <Slideshow />
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                background: 'rgba(0,0,0,0.32)'
              }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1.2rem', color: '#fff', textAlign: 'center', textShadow: '0 2px 12px #000' }}>Hospital Hub</h1>
                <p style={{ fontSize: '1.2rem', marginTop: '1.5rem', textAlign: 'center', maxWidth: 500, color: '#f1f5f9', textShadow: '0 2px 8px #000' }}>
                  Please <a href="/login" style={{ color: '#60a5fa', textDecoration: 'underline' }}>login</a> or <a href="/register" style={{ color: '#60a5fa', textDecoration: 'underline' }}>register</a> to access your role section.
                </p>
              </div>
            </div>
          </>
        } />
        <Route path="/patient-dashboard" element={
          <>
            <Navbar />
            <ProtectedRoute allowedRole="patient">
              <PatientDashboard />
            </ProtectedRoute>
          </>
        } />
        <Route path="/book-appointment" element={
          <>
            <Navbar />
            <ProtectedRoute allowedRole="patient">
              <BookAppointment />
            </ProtectedRoute>
          </>
        } />
        <Route path="/my-appointments" element={
          <>
            <Navbar />
            <ProtectedRoute allowedRole="patient">
              <MyAppointments />
            </ProtectedRoute>
          </>
        } />
        <Route path="/doctor-dashboard" element={
          <>
            <Navbar />
            <ProtectedRoute allowedRole="doctor">
              <DoctorDashboard />
            </ProtectedRoute>
          </>
        } />
        <Route path="/my-schedule" element={
          <>
            <Navbar />
            <ProtectedRoute allowedRole="doctor">
              <MySchedule />
            </ProtectedRoute>
          </>
        } />
        <Route path="/doctor-patients" element={
          <>
            <Navbar />
            <ProtectedRoute allowedRole="doctor">
              <Patients />
            </ProtectedRoute>
          </>
        } />
        <Route path="/nurse-dashboard" element={
          <>
            <Navbar />
            <ProtectedRoute allowedRole="nurse">
              <NurseDashboard />
            </ProtectedRoute>
          </>
        } />
        <Route path="/patient-care" element={
          <>
            <Navbar />
            <ProtectedRoute allowedRole="nurse">
              <PatientCare />
            </ProtectedRoute>
          </>
        } />

        {/* Admin Routes - AdminLayout (sidebar + top bar, no Navbar) */}
        <Route path="/admin-dashboard" element={
          <ProtectedRoute allowedRole="admin">
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/manage-doctors" element={
          <ProtectedRoute allowedRole="admin">
            <AdminLayout>
              <ManageDoctors />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/manage-patients" element={
          <ProtectedRoute allowedRole="admin">
            <AdminLayout>
              <ManagePatients />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/view-appointments" element={
          <ProtectedRoute allowedRole="admin">
            <AdminLayout>
              <ViewAppointments />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/manage-users" element={
          <ProtectedRoute allowedRole="admin">
            <AdminLayout>
              <ManageUsers />
            </AdminLayout>
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
    </AuthProvider>
  );
}

export default App;

