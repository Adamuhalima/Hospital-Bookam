import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { isLoggedIn, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const roleLinks = {
    patient: [
      { path: '/patient-dashboard', label: 'Dashboard' },
      { path: '/book-appointment', label: 'Book Appointment' },
      { path: '/my-appointments', label: 'My Appointments' }
    ],
    doctor: [
      { path: '/doctor-dashboard', label: 'Dashboard' },
      { path: '/my-schedule', label: 'Schedule' },
      { path: '/doctor-patients', label: 'Patients' }
    ],
    nurse: [
      { path: '/nurse-dashboard', label: 'Dashboard' },
      { path: '/patient-care', label: 'Patient Care' }
    ],
    admin: [
      { path: '/admin-dashboard', label: 'Dashboard' },
      { path: '/manage-doctors', label: 'Manage Doctors' },
      { path: '/manage-patients', label: 'Manage Patients' },
      { path: '/view-appointments', label: 'View Appointments' }
    ]
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <i className='fas fa-hospital'></i> Hospital Booking
        </Link>
        <ul className="navbar-menu">
          {!isLoggedIn ? (
            <>
              <li className="navbar-item">
                <Link to="/login" className="navbar-link">Login</Link>
              </li>
              <li className="navbar-item">
                <Link to="/register" className="navbar-link">Register</Link>
              </li>
            </>
          ) : (
            <>
              <li className="navbar-item">
                <span>Welcome, {role}!</span>
              </li>
              {roleLinks[role]?.map((link) => (
                <li key={link.path} className="navbar-item">
                  <Link to={link.path} className="navbar-link">{link.label}</Link>
                </li>
              ))}
              <li className="navbar-item">
                <button onClick={handleLogout} className="navbar-link logout-btn">Logout</button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

