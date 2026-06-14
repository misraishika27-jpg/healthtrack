import React from 'react';
import { mockData } from '../data/mockData';

const MedicationLog = () => {
  return (
    <div className="animate-fade-in">
      <h1 className="title">Medication Log</h1>
      <p className="subtitle">Track and manage your daily prescriptions.</p>
      
      <div className="grid-cols-2">
        {mockData.medications.map(med => (
          <div key={med.id} className="card">
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>{med.name}</h3>
            <div style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Dosage: {med.dosage} <br />
              Frequency: {med.frequency} at {med.time}
            </div>
            <button className={`btn ${med.taken ? '' : 'btn-primary'}`} style={{ width: '100%' }}>
              {med.taken ? 'Mark as Pending' : 'Mark as Taken'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MedicationLog;
