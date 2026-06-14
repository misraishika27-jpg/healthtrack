import React from 'react';
import { mockData } from '../data/mockData';

const DoctorContacts = () => {
  return (
    <div className="animate-fade-in">
      <h1 className="title">Doctor Contacts</h1>
      <p className="subtitle">Your personal directory of healthcare providers.</p>
      
      <div className="grid-cols-2">
        {mockData.doctors.map(doctor => (
          <div key={doctor.id} className="card">
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{doctor.name}</h3>
            <div style={{ color: 'var(--accent-secondary)', fontWeight: 500, marginBottom: '1rem' }}>
              {doctor.specialty}
            </div>
            <div style={{ color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div>📞 {doctor.phone}</div>
              <div>✉️ {doctor.email}</div>
              <div>📍 {doctor.address}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorContacts;
