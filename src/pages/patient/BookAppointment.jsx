import React, { useState } from 'react';

export default function BookAppointment() {
  const [formData, setFormData] = useState({ doctor: '', date: '', reason: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Appointment Booking:', formData);
    alert('Appointment booking submitted!');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Book Appointment</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="doctor"
          placeholder="Select Doctor"
          value={formData.doctor}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
        <textarea
          name="reason"
          placeholder="Reason for Visit"
          value={formData.reason}
          onChange={handleChange}
          required
        ></textarea>
        <button type="submit">Book Appointment</button>
      </form>
    </div>
  );
}
