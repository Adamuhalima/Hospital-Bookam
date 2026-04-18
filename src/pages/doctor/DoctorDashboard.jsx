import React, { useState } from 'react';

// Mock data for demonstration
const mockStats = {
  todaysAppointments: 4,
  totalPatients: 18,
  upcoming: [
    { time: '09:00 AM', patient: 'John Doe', reason: 'Checkup' },
    { time: '10:30 AM', patient: 'Jane Smith', reason: 'Consultation' },
    { time: '01:00 PM', patient: 'Alice Brown', reason: 'Follow-up' },
  ],
};

const mockNotifications = [
  { id: 1, message: 'New patient assigned: John Doe' },
  { id: 2, message: 'Appointment rescheduled for Jane Smith' },
  { id: 3, message: 'Lab results available for Alice Brown' },
];

export default function DoctorDashboard() {
  const [showNotif, setShowNotif] = useState(false);
  const [toast, setToast] = useState(null);

  const handleBellClick = () => {
    setShowNotif((prev) => !prev);
  };

  const handleNotifClick = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
    setShowNotif(false);
  };

  return (
    <div style={{ padding: '20px', position: 'relative' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1>Doctor Dashboard</h1>
        <div style={{ position: 'relative' }}>
          <button
            aria-label="Notifications"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: 24,
              position: 'relative',
              marginRight: 8
            }}
            onClick={handleBellClick}
          >
            <span role="img" aria-label="bell">🔔</span>
            <span style={{
              position: 'absolute',
              top: 0,
              right: 0,
              background: '#ef4444',
              color: '#fff',
              borderRadius: '50%',
              fontSize: 12,
              width: 18,
              height: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700
            }}>{mockNotifications.length}</span>
          </button>
          {showNotif && (
            <div style={{
              position: 'absolute',
              top: 36,
              right: 0,
              background: '#fff',
              boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
              borderRadius: 8,
              minWidth: 220,
              zIndex: 10
            }}>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {mockNotifications.map((n) => (
                  <li key={n.id} style={{ borderBottom: '1px solid #f1f5f9', padding: '12px 16px', cursor: 'pointer' }} onClick={() => handleNotifClick(n.message)}>
                    {n.message}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      {toast && (
        <div style={{
          position: 'fixed',
          top: 24,
          right: 24,
          background: '#2563eb',
          color: '#fff',
          padding: '14px 28px',
          borderRadius: 8,
          boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
          zIndex: 1000,
          fontWeight: 500,
          fontSize: 16
        }}>
          {toast}
        </div>
      )}
      <div style={{ display: 'flex', gap: '2rem', margin: '20px 0' }}>
        <div style={{ background: '#f0f4f8', padding: '1rem 2rem', borderRadius: '8px' }}>
          <h3>Today's Appointments</h3>
          <p style={{ fontSize: '2rem', margin: 0 }}>{mockStats.todaysAppointments}</p>
        </div>
        <div style={{ background: '#f0f4f8', padding: '1rem 2rem', borderRadius: '8px' }}>
          <h3>Total Patients</h3>
          <p style={{ fontSize: '2rem', margin: 0 }}>{mockStats.totalPatients}</p>
        </div>
      </div>
      <div style={{ marginTop: '30px' }}>
        <h2>Upcoming Appointments</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
          <thead>
            <tr style={{ background: '#e0e7ef' }}>
              <th style={{ padding: '8px', textAlign: 'left' }}>Time</th>
              <th style={{ padding: '8px', textAlign: 'left' }}>Patient</th>
              <th style={{ padding: '8px', textAlign: 'left' }}>Reason</th>
            </tr>
          </thead>
          <tbody>
            {mockStats.upcoming.map((appt, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '8px' }}>{appt.time}</td>
                <td style={{ padding: '8px' }}>{appt.patient}</td>
                <td style={{ padding: '8px' }}>{appt.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
