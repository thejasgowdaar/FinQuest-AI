import React from "react";
import { Award, Sparkles } from "lucide-react";

const LEVEL_THRESHOLDS = [
  { level: 1, title: "Beginner", min: 0, next: 100 },
  { level: 2, title: "Smart Saver", min: 100, next: 300 },
  { level: 3, title: "Budget Master", min: 300, next: 600 },
  { level: 4, title: "Finance Pro", min: 600, next: 1000 },
  { level: 5, title: "Money Champion", min: 1000, next: 1000 }
];

export default function LevelCard({ totalXP = 0, level = 1 }) {
  const current = LEVEL_THRESHOLDS.find((l) => l.level === level) || LEVEL_THRESHOLDS[0];
  const isMax = level >= 5;
  const progress = isMax
    ? 100
    : Math.min(100, Math.max(0, Math.round(((totalXP - current.min) / (current.next - current.min)) * 100)));

  return (
    <div className="bg-[#17233B] border border-slate-800 rounded-2xl p-5 shadow-lg">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-violet-500/15 text-violet-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-400">Current Rank</p>
            <h3 className="text-lg font-bold text-slate-50">
              Level {current.level}: {current.title}
            </h3>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-400">
          <Sparkles className="w-3.5 h-3.5" /> {totalXP} XP
        </span>
      </div>

      <div className="w-full h-3 bg-[#0B1020] rounded-full overflow-hidden mb-2">
        <div
          className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-slate-400">
        <span>{current.min} XP</span>
        <span>{isMax ? "Max Level Reached!" : `${current.next - totalXP} XP to Level ${level + 1}`}</span>
      </div>
    </div>
  );
}
