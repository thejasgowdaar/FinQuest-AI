import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Tutor from './pages/Tutor';
import Auth from './pages/Auth';
import Quiz from './pages/Quiz';
import Profile from './pages/Profile';
import Budget from './pages/Budget';
import Savings from './pages/Savings';
import Learning from './pages/Learning';
import Achievements from './pages/Achievements';
import Leaderboard from './pages/Leaderboard';






// Placeholder components for other routes
const Placeholder = ({ title }) => (
  <div className="flex items-center justify-center h-screen text-hud-text bg-hud-void">
    <h1 className="text-3xl font-display">{title}</h1>
  </div>
);

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-hud-void text-hud-text">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-auto p-4">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/landing" element={<Landing />} />
            <Route path="/tutor" element={<Tutor />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/budget" element={<Budget />} />
            <Route path="/savings" element={<Savings />} />
            <Route path="/learning" element={<Learning />} />
            <Route path="/profile" element={<Placeholder title="Profile" />} />
            <Route path="*" element={<div className="text-center">Page Not Found</div>} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
