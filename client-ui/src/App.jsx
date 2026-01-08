import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Shell from './components/Shell';
import DashboardView from './views/DashboardView';
import AcademyView from './views/AcademyView';
import MonitoringView from './views/MonitoringView';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Shell>
          <Routes>
            <Route path="/" element={<DashboardView />} />
            <Route path="/academy" element={<AcademyView />} />
            <Route path="/monitoring" element={<MonitoringView />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Shell>
      </div>
    </BrowserRouter>
  );
}

export default App;
