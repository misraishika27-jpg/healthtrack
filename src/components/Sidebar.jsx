import React from 'react';
import { NavLink } from 'react-router-dom';
import { Activity, Pill, CalendarHeart, Users, FileClock } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <Activity size={20} /> },
    { name: 'Medications', path: '/medications', icon: <Pill size={20} /> },
    { name: 'Check-ups', path: '/checkups', icon: <CalendarHeart size={20} /> },
    { name: 'Doctors', path: '/doctors', icon: <Users size={20} /> },
    { name: 'Illness History', path: '/history', icon: <FileClock size={20} /> },
  ];

  return (
    <div className="sidebar glass-panel">
      <div className="sidebar-header">
        <Activity className="logo-icon" size={32} />
        <h2>HealthTrack</h2>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path} 
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
