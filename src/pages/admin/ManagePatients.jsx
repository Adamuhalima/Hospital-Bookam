import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';

const mockPatients = [
  { id: 1, name: 'John Doe', age: 35, condition: 'Hypertension', contact: 'john.doe@email.com' },
  { id: 2, name: 'Jane Smith', age: 28, condition: 'Diabetes', contact: 'jane.smith@email.com' },
  { id: 3, name: 'Bob Wilson', age: 45, condition: 'Asthma', contact: 'bob.wilson@email.com' }
];

const ManagePatients = () => {
  const [patients, setPatients] = useState(mockPatients);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', age: '', condition: '', contact: '' });

  const addPatient = () => {
    const newPatient = {
      id: patients.length + 1,
      name: 'New Patient',
      age: 30,
      condition: 'General Checkup',
      contact: 'new@email.com'
    };
    setPatients([...patients, newPatient]);
  };

  const editPatient = (patient) => {
    setEditingId(patient.id);
    setEditForm(patient);
  };

  const saveEdit = () => {
    setPatients(patients.map(p => p.id === editingId ? { ...editForm, id: editingId } : p));
    setEditingId(null);
  };

  const deletePatient = (id) => {
    setPatients(patients.filter(p => p.id !== id));
  };

  return (
    <div className="admin-container">
      {/* <AdminSidebar /> */}
      <main className="admin-main">
        <div className="card">
          <h1> <i className="fas fa-user-injured"></i> Manage Patients</h1>
          <button className="btn" onClick={addPatient}>+ Add Patient</button>
          {editingId && (
            <div style={{ margin: '1rem 0', padding: '1rem', background: '#f0f9ff', borderRadius: '8px' }}>
              <h3>Edit Patient</h3>
              <input
                value={editForm.name}
                onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                placeholder="Name"
                style={{ marginRight: '0.5rem', padding: '0.5rem' }}
              />
              <input
                value={editForm.age}
                onChange={(e) => setEditForm({...editForm, age: e.target.value})}
                placeholder="Age"
                type="number"
                style={{ marginRight: '0.5rem', padding: '0.5rem' }}
              />
              <input
                value={editForm.condition}
                onChange={(e) => setEditForm({...editForm, condition: e.target.value})}
                placeholder="Condition"
                style={{ marginRight: '0.5rem', padding: '0.5rem' }}
              />
              <input
                value={editForm.contact}
                onChange={(e) => setEditForm({...editForm, contact: e.target.value})}
                placeholder="Contact"
                style={{ marginRight: '0.5rem', padding: '0.5rem' }}
              />
              <button className="btn" onClick={saveEdit}>Save</button>
              <button className="btn btn-danger" onClick={() => setEditingId(null)}>Cancel</button>
            </div>
          )}
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Condition</th>
                <th>Contact</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.map(patient => (
                <tr key={patient.id}>
                  <td>{patient.id}</td>
                  <td>{patient.name}</td>
                  <td>{patient.age}</td>
                  <td>{patient.condition}</td>
                  <td>{patient.contact}</td>
                  <td>
                    <button className="btn" onClick={() => editPatient(patient)} style={{ marginRight: '0.5rem' }}>Edit</button>
                    <button className="btn btn-danger" onClick={() => deletePatient(patient.id)}>Delete</button>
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

export default ManagePatients;

