import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';

const mockDoctors = [
  { id: 1, name: 'Dr. John Smith', specialty: 'Cardiology', email: 'john@hospital.com', phone: '123-456-7890' },
  { id: 2, name: 'Dr. Jane Doe', specialty: 'Neurology', email: 'jane@hospital.com', phone: '098-765-4321' },
  { id: 3, name: 'Dr. Mike Johnson', specialty: 'Orthopedics', email: 'mike@hospital.com', phone: '111-222-3333' }
];

const ManageDoctors = () => {
  const [doctors, setDoctors] = useState(mockDoctors);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', specialty: '', email: '', phone: '' });

  const addDoctor = () => {
    const newDoctor = {
      id: doctors.length + 1,
      name: 'New Doctor',
      specialty: 'General',
      email: 'new@hospital.com',
      phone: '000-000-0000'
    };
    setDoctors([...doctors, newDoctor]);
  };

  const editDoctor = (doctor) => {
    setEditingId(doctor.id);
    setEditForm(doctor);
  };

  const saveEdit = () => {
    setDoctors(doctors.map(d => d.id === editingId ? { ...editForm, id: editingId } : d));
    setEditingId(null);
  };

  const deleteDoctor = (id) => {
    setDoctors(doctors.filter(d => d.id !== id));
  };

  return (
    <div className="admin-main" style={{ padding: '2rem' }}>
      <div className="card">
        <h1><i className="fas fa-user-md" style={{ marginRight: '0.5rem' }}></i>Manage Doctors</h1>
        <button className="btn" onClick={addDoctor}>
          <i className="fas fa-plus" style={{ marginRight: '0.5rem' }}></i>
          Add Doctor
        </button>
        {editingId && (
          <div style={{ margin: '1rem 0', padding: '1rem', background: '#f0f9ff', borderRadius: '8px' }}>
            <h3><i className="fas fa-edit" style={{ marginRight: '0.5rem' }}></i>Edit Doctor</h3>
            <input
              value={editForm.name}
              onChange={(e) => setEditForm({...editForm, name: e.target.value})}
              placeholder="Name"
              style={{ marginRight: '0.5rem', padding: '0.5rem' }}
            />
            <input
              value={editForm.specialty}
              onChange={(e) => setEditForm({...editForm, specialty: e.target.value})}
              placeholder="Specialty"
              style={{ marginRight: '0.5rem', padding: '0.5rem' }}
            />
            <input
              value={editForm.email}
              onChange={(e) => setEditForm({...editForm, email: e.target.value})}
              placeholder="Email"
              style={{ marginRight: '0.5rem', padding: '0.5rem' }}
            />
            <input
              value={editForm.phone}
              onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
              placeholder="Phone"
              style={{ marginRight: '0.5rem', padding: '0.5rem' }}
            />
            <button className="btn" onClick={saveEdit}>
              <i className="fas fa-save" style={{ marginRight: '0.5rem' }}></i>Save
            </button>
            <button className="btn btn-danger" onClick={() => setEditingId(null)}>
              <i className="fas fa-times" style={{ marginRight: '0.5rem' }}></i>Cancel
            </button>
          </div>
        )}
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Specialty</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map(doctor => (
              <tr key={doctor.id}>
                <td>{doctor.id}</td>
                <td>{doctor.name}</td>
                <td>{doctor.specialty}</td>
                <td>{doctor.email}</td>
                <td>{doctor.phone}</td>
                <td>
                  <button className="btn" onClick={() => editDoctor(doctor)} style={{ marginRight: '0.5rem' }}>
                    <i className="fas fa-edit"></i>
                  </button>
                  <button className="btn btn-danger" onClick={() => deleteDoctor(doctor.id)}>
                    <i className="fas fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageDoctors;

