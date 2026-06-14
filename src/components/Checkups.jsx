import React from 'react';
import { mockData } from '../data/mockData';

const Checkups = () => {
  return (
    <div className="animate-fade-in">
      <h1 className="title">Health Check-ups</h1>
      <p className="subtitle">Manage your upcoming and past medical appointments.</p>
      
      <div className="card glass-panel" style={{ marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Upcoming Appointments</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {mockData.checkups.filter(c => c.type === 'Upcoming').map(checkup => (
            <div key={checkup.id} style={{ padding: '1rem', background: 'var(--bg-secondary)', borderRadius: 'var(--border-radius)', border: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>{checkup.title}</h3>
                  <div style={{ color: 'var(--text-secondary)' }}>with {checkup.doctor}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>{checkup.date}</div>
                  <div style={{ color: 'var(--text-secondary)' }}>{checkup.time}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card glass-panel">
        <h2 style={{ marginBottom: '1rem' }}>Past Appointments</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {mockData.checkups.filter(c => c.type === 'Past').map(checkup => (
            <div key={checkup.id} style={{ padding: '1rem', background: 'var(--bg-secondary)', borderRadius: 'var(--border-radius)', border: '1px solid var(--glass-border)', opacity: 0.7 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>{checkup.title}</h3>
                  <div style={{ color: 'var(--text-secondary)' }}>with {checkup.doctor}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 600 }}>{checkup.date}</div>
                  <div style={{ color: 'var(--text-secondary)' }}>{checkup.time}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Checkups;
