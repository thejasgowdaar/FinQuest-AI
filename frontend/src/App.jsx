import React from "react";
import { BrowserRouter, NavLink, Route, Routes, Navigate } from "react-router-dom";
import { BookOpen, Wallet, PiggyBank, Sparkles } from "lucide-react";
import { AuthProvider } from "./context/AuthContext";
import Learning from "./pages/Learning";
import Budget from "./pages/Budget";
import Savings from "./pages/Savings";

const navClass = ({ isActive }) =>
  "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 " +
  (isActive
    ? "bg-violet-600 text-white shadow-lg shadow-violet-600/30"
    : "text-slate-300 hover:bg-slate-800/80 hover:text-white");

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-[#070B19] text-slate-100 font-sans antialiased">
          <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0B1020]/90 backdrop-blur-md">
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-md shadow-violet-500/20">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-extrabold tracking-tight text-white">
                  FinQuest <span className="text-violet-400">AI</span>
                </span>
              </div>

              <nav className="flex items-center gap-2 bg-[#111A2E] p-1.5 rounded-2xl border border-slate-800">
                <NavLink to="/learning" className={navClass}>
                  <BookOpen className="w-4 h-4" />
                  <span>Learning</span>
                </NavLink>
                <NavLink to="/budget" className={navClass}>
                  <Wallet className="w-4 h-4" />
                  <span>Budget</span>
                </NavLink>
                <NavLink to="/savings" className={navClass}>
                  <PiggyBank className="w-4 h-4" />
                  <span>Savings</span>
                </NavLink>
              </nav>

              <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-xs font-semibold text-violet-300">
                Student Edition (INR)
              </div>
            </div>
          </header>

          <main className="pb-16">
            <Routes>
              <Route path="/" element={<Navigate to="/learning" replace />} />
              <Route path="/learning" element={<Learning />} />
              <Route path="/budget" element={<Budget />} />
              <Route path="/savings" element={<Savings />} />
              <Route path="*" element={<Navigate to="/learning" replace />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
