import React from 'react';
import AdminSidebar from '../pages/admin/AdminSidebar';
import { useAuth } from '../contexts/AuthContext';
import { useLocation } from 'react-router-dom';

const AdminLayout = ({ children }) => {
  const { logout } = useAuth();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  return (
    <div className="admin-container">
      <AdminSidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Top bar with logo and logout */}
        <header style={{
          background: 'linear-gradient(135deg, #87CEEB 0%, #5dade2 100%)',
          padding: '1rem 2rem',
          color: 'white',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 4px 6px -1px rgba(0, 0,0,0.1)',
          position: 'sticky',
          top: 0,
          zIndex: 1000
        }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
            <i className="fas fa-hospital" style={{ marginRight: '0.5rem' }}></i>
            Hospital Hub - Admin
          </div>
          <button 
            onClick={handleLogout}
            style={{
              background: 'rgba(239,68,68,0.8)',
              color: 'white',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '500',
              transition: 'background 0.3s'
            }}
            onMouseOver={(e) => e.target.style.background = 'rgba(220,38,38,0.9)'}
            onMouseOut={(e) => e.target.style.background = 'rgba(239,68,68,0.8)'}
          >
            <i className="fas fa-sign-out-alt" style={{ marginRight: '0.5rem' }}></i>
            Logout
          </button>
        </header>
        <main className="admin-main">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

