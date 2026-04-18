import React from 'react';

// Mock data for demonstration
const mockPatients = [
  { id: 1, name: 'John Doe', age: 34, gender: 'Male', lastVisit: '2026-04-10' },
  { id: 2, name: 'Jane Smith', age: 28, gender: 'Female', lastVisit: '2026-03-22' },
  { id: 3, name: 'Alice Brown', age: 41, gender: 'Female', lastVisit: '2026-04-01' },
  { id: 4, name: 'Bob Lee', age: 50, gender: 'Male', lastVisit: '2026-02-15' },
];

export default function Patients() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>My Patients</h1>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ background: '#e0e7ef' }}>
            <th style={{ padding: '8px', textAlign: 'left' }}>Name</th>
            <th style={{ padding: '8px', textAlign: 'left' }}>Age</th>
            <th style={{ padding: '8px', textAlign: 'left' }}>Gender</th>
            <th style={{ padding: '8px', textAlign: 'left' }}>Last Visit</th>
          </tr>
        </thead>
        <tbody>
          {mockPatients.map(patient => (
            <tr key={patient.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '8px' }}>{patient.name}</td>
              <td style={{ padding: '8px' }}>{patient.age}</td>
              <td style={{ padding: '8px' }}>{patient.gender}</td>
              <td style={{ padding: '8px' }}>{patient.lastVisit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
