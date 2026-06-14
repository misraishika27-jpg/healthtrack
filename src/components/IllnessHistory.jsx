import React from 'react';
import { mockData } from '../data/mockData';

const IllnessHistory = () => {
  return (
    <div className="animate-fade-in">
      <h1 className="title">Illness History</h1>
      <p className="subtitle">A timeline of your past health conditions and symptoms.</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative', paddingLeft: '1.5rem', borderLeft: '2px solid var(--accent-primary)' }}>
        {mockData.illnessHistory.map(illness => (
          <div key={illness.id} className="card" style={{ position: 'relative' }}>
            {/* Timeline dot */}
            <div style={{ 
              position: 'absolute', 
              left: '-2.1rem', 
              top: '1.5rem', 
              width: '1rem', 
              height: '1rem', 
              borderRadius: '50%', 
              background: 'var(--accent-primary)',
              border: '3px solid var(--bg-primary)'
            }} />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{illness.condition}</h3>
                <div style={{ color: 'var(--text-secondary)' }}>
                  {illness.startDate} to {illness.endDate}
                </div>
              </div>
              <div style={{ 
                padding: '0.25rem 0.75rem', 
                borderRadius: '9999px', 
                fontSize: '0.875rem', 
                fontWeight: 600,
                background: illness.severity === 'Moderate' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                color: illness.severity === 'Moderate' ? 'var(--warning)' : 'var(--success)'
              }}>
                {illness.severity}
              </div>
            </div>
            
            <div>
              <div style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Symptoms:</div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {illness.症状?.map(sym => (
                  <span key={sym} style={{ padding: '0.25rem 0.75rem', background: 'var(--bg-primary)', borderRadius: '0.5rem', fontSize: '0.875rem', border: '1px solid var(--glass-border)' }}>
                    {sym}
                  </span>
                )) || illness.symptoms.map(sym => (
                  <span key={sym} style={{ padding: '0.25rem 0.75rem', background: 'var(--bg-primary)', borderRadius: '0.5rem', fontSize: '0.875rem', border: '1px solid var(--glass-border)' }}>
                    {sym}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IllnessHistory;
