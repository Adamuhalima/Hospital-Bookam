import React from 'react';
import { Link } from 'react-router-dom';

const AdminSidebar = () => {
  const navItems = [
    { path: '/admin-dashboard', label: 'Dashboard', icon: 'fas fa-tachometer-alt' },
    { path: '/manage-doctors', label: 'Manage Doctors', icon: 'fas fa-user-md' },
    { path: '/manage-patients', label: 'Manage Patients', icon: 'fas fa-users' },
    { path: '/view-appointments', label: 'View Appointments', icon: 'fas fa-calendar-alt' }
  ];

  return (
    <aside className="admin-sidebar">
      <div style={{ padding: '1rem 1.5rem', fontSize: '1.2rem', fontWeight: 'bold', borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
        Admin Panel
      </div>
      <ul>
        {navItems.map((item) => (
          <li key={item.path}>
            <Link to={item.path}>
              <i className={item.icon} style={{ display: 'inline-block', width: '24px', textAlign: 'center', marginRight: '8px' }}></i>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default AdminSidebar;

