import React from 'react';
import { mockData } from '../data/mockData';
import { Pill, Calendar, Activity, CheckCircle, Clock } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="animate-fade-in">
      <h1 className="title">Dashboard</h1>
      <p className="subtitle">Welcome back! Here's your health summary.</p>
      
      <div className="grid-cols-3">
        <div className="card glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Pill color="var(--accent-primary)" />
            <h3 className="subtitle" style={{ margin: 0 }}>Today's Medications</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {mockData.medications.map(med => (
              <div key={med.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', background: 'var(--bg-primary)', borderRadius: '0.5rem', border: '1px solid var(--glass-border)' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontWeight: 600 }}>{med.name}</span>
                  <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{med.dosage}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {med.taken ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--success)', fontSize: '0.875rem', fontWeight: 500 }}>
                      <CheckCircle size={16} /> Taken
                    </span>
                  ) : (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--warning)', fontSize: '0.875rem', fontWeight: 500 }}>
                      <Clock size={16} /> Pending
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="card glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar color="var(--accent-secondary)" />
            <h3 className="subtitle" style={{ margin: 0 }}>Upcoming Check-ups</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {mockData.checkups.filter(c => c.type === 'Upcoming').map(checkup => (
              <div key={checkup.id} style={{ display: 'flex', gap: '1rem', padding: '0.75rem', background: 'var(--bg-primary)', borderRadius: '0.5rem', border: '1px solid var(--glass-border)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minWidth: '3.5rem', background: 'var(--bg-secondary)', borderRadius: '0.5rem', padding: '0.5rem', border: '1px solid var(--glass-border)' }}>
                  <span style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--accent-secondary)' }}>{checkup.date.split(' ')[0]}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{checkup.date.split(' ')[1]}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <strong style={{ fontSize: '1rem' }}>{checkup.title}</strong>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.25rem' }}>
                    <Clock size={14} /> {checkup.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity color="var(--danger)" />
            <h3 className="subtitle" style={{ margin: 0 }}>Recent Illnesses</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {mockData.illnessHistory.slice(0, 2).map(illness => (
              <div key={illness.id} style={{ display: 'flex', flexDirection: 'column', padding: '0.75rem', background: 'var(--bg-primary)', borderRadius: '0.5rem', border: '1px solid var(--glass-border)' }}>
                <strong style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{illness.condition}</strong>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  <Calendar size={14} /> 
                  <span>{illness.startDate} &rarr; {illness.endDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
