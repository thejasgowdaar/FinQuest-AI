import React, { useEffect, useState } from "react";
import { Award, BookOpen, Sparkles } from "lucide-react";
import { MODULES_DATA } from "../data/modulesData";
import ProgressCard from "../components/ProgressCard";

const STORAGE_KEY = "finquest_completed_modules_v1";

export default function Learning() {
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [completedIds]);

  const handleToggleComplete = (id) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalXp = MODULES_DATA.filter((m) => completedIds.includes(m.id)).reduce(
    (sum, m) => sum + m.xp,
    0
  );

  return (
    <div className="min-h-screen bg-[#0B1020] text-slate-100 px-6 py-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-400 mb-1">
              <BookOpen className="w-4 h-4" />
              FinQuest AI Learning Center
            </div>
            <h1 className="text-3xl font-bold text-white">Student Money Modules</h1>
            <p className="text-sm text-slate-400 mt-1">
              Bite-sized INR lessons built for college budgets, UPI safety, and early investing.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-[#111A2E] border border-slate-800 px-4 py-3">
              <div className="text-xs text-slate-400 flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                Modules Done
              </div>
              <div className="text-xl font-bold text-white mt-0.5">
                {completedIds.length} / {MODULES_DATA.length}
              </div>
            </div>

            <div className="rounded-xl bg-[#111A2E] border border-slate-800 px-4 py-3">
              <div className="text-xs text-slate-400 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                Earned XP
              </div>
              <div className="text-xl font-bold text-violet-300 mt-0.5">{totalXp} XP</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MODULES_DATA.map((module) => (
            <ProgressCard
              key={module.id}
              module={module}
              isCompleted={completedIds.includes(module.id)}
              onToggleComplete={handleToggleComplete}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
