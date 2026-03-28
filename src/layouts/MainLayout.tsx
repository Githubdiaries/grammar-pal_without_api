import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import StudentChatUI from '../components/chat/StudentChatUI';

const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-50 text-ink font-sans selection:bg-primary/20">
      <Navbar />
      <main className="pt-20">
        <Outlet />
      </main>
      <StudentChatUI />
    </div>
  );
};

export default MainLayout;
// ← REFACTORED 2026
