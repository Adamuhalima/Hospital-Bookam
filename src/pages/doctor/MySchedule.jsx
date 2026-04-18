import React from 'react';

// Mock data for demonstration
const mockAppointments = [
  { id: 1, date: '2026-04-18', time: '09:00 AM', patient: 'John Doe', reason: 'Checkup' },
  { id: 2, date: '2026-04-18', time: '10:30 AM', patient: 'Jane Smith', reason: 'Consultation' },
  { id: 3, date: '2026-04-18', time: '01:00 PM', patient: 'Alice Brown', reason: 'Follow-up' },
  { id: 4, date: '2026-04-19', time: '11:00 AM', patient: 'Bob Lee', reason: 'Routine' },
];

export default function MySchedule() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>My Schedule</h1>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ background: '#e0e7ef' }}>
            <th style={{ padding: '8px', textAlign: 'left' }}>Date</th>
            <th style={{ padding: '8px', textAlign: 'left' }}>Time</th>
            <th style={{ padding: '8px', textAlign: 'left' }}>Patient</th>
            <th style={{ padding: '8px', textAlign: 'left' }}>Reason</th>
          </tr>
        </thead>
        <tbody>
          {mockAppointments.map(appt => (
            <tr key={appt.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '8px' }}>{appt.date}</td>
              <td style={{ padding: '8px' }}>{appt.time}</td>
              <td style={{ padding: '8px' }}>{appt.patient}</td>
              <td style={{ padding: '8px' }}>{appt.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
