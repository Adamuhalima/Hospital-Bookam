import React from 'react';
import AdminSidebar from './AdminSidebar';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const stats = [
    { title: 'Total Doctors', value: 25, icon: 'fas fa-user-md', change: '+2' },
    { title: 'Total Patients', value: 150, icon: 'fas fa-users', change: '+10' },
    { title: 'Pending Appointments', value: 12, icon: 'fas fa-clock', change: '-3' },
    { title: 'Today Appointments', value: 8, icon: 'fas fa-calendar-day', change: '+1' }
  ];

  const recentActivity = [
    'New appointment booked by John Doe',
    'Dr. Smith approved schedule',
    'Patient Jane Smith checked in'
  ];

  return (
    <div className="admin-main" style={{ padding: '2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          <i className="fas fa-tachometer-alt" style={{ marginRight: '1rem' }}></i>
          Dashboard
        </h1>
        <p>Welcome to the hospital administration dashboard. Overview of key metrics.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
              <i className={stat.icon} style={{ fontSize: '2rem', marginRight: '1rem', color: '#87CEEB' }}></i>
              <div>
                <h2 style={{ margin: 0, fontSize: '2rem', color: '#1e40af' }}>{stat.value}</h2>
                <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>{stat.title}</p>
              </div>
            </div>
            <small style={{ color: '#64748b' }}>Change: <span style={{ color: '#10b981' }}>{stat.change}</span></small>
          </div>
        ))}
      </div>
      <div className="card" style={{ marginTop: '2rem' }}>
        <h2><i className="fas fa-history" style={{ marginRight: '0.5rem' }}></i>Recent Activity</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {recentActivity.map((activity, index) => (
            <li key={index} style={{ padding: '0.75rem 0', borderBottom: index < recentActivity.length - 1 ? '1px solid #e2e8f0' : 'none' }}>
              {activity}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminDashboard;

