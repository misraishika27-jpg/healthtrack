import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import MedicationLog from './components/MedicationLog';
import Checkups from './components/Checkups';
import DoctorContacts from './components/DoctorContacts';
import IllnessHistory from './components/IllnessHistory';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/medications" element={<MedicationLog />} />
            <Route path="/checkups" element={<Checkups />} />
            <Route path="/doctors" element={<DoctorContacts />} />
            <Route path="/history" element={<IllnessHistory />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
