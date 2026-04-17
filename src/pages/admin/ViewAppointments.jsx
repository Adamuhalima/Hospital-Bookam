import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';

const mockAppointments = [
  { id: 1, patient: 'John Doe', doctor: 'Dr. John Smith', date: '2024-10-10', time: '10:00 AM', status: 'pending' },
  { id: 2, patient: 'Jane Smith', doctor: 'Dr. Jane Doe', date: '2024-10-11', time: '2:00 PM', status: 'approved' },
  { id: 3, patient: 'Bob Wilson', doctor: 'Dr. Mike Johnson', date: '2024-10-12', time: '9:30 AM', status: 'cancelled' }
];

const ViewAppointments = () => {
  const [appointments, setAppointments] = useState(mockAppointments);

  const approveAppointment = (id) => {
    setAppointments(appointments.map(app => app.id === id ? { ...app, status: 'approved' } : app));
  };

  const cancelAppointment = (id) => {
    setAppointments(appointments.map(app => app.id === id ? { ...app, status: 'cancelled' } : app));
  };

  return (
    <div className="admin-container">
      {/* <AdminSidebar /> */}
      <main className="admin-main">
        <div className="card">
          <h1> <i className="fas fa-calendar-alt"></i> View Appointments</h1>
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(app => (
                <tr key={app.id}>
                  <td>{app.id}</td>
                  <td>{app.patient}</td>
                  <td>{app.doctor}</td>
                  <td>{app.date}</td>
                  <td>{app.time}</td>
                  <td>
                    <span style={{ 
                      color: app.status === 'approved' ? 'green' : app.status === 'cancelled' ? 'red' : 'orange',
                      fontWeight: 'bold'
                    }}>
                      {app.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    {app.status === 'pending' && (
                      <>
                        <button className="btn btn-success" onClick={() => approveAppointment(app.id)} style={{ marginRight: '0.5rem' }}>Approve</button>
                        <button className="btn btn-danger" onClick={() => cancelAppointment(app.id)} >Cancel</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default ViewAppointments;

