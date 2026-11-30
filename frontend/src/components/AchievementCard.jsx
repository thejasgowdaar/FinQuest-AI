import React from "react";
import { BookOpen, Award, PiggyBank, PieChart, Flame, Trophy, Lock } from "lucide-react";

const ICON_MAP = { BookOpen, Award, PiggyBank, PieChart, Flame, Trophy };

export default function AchievementCard({ badge }) {
  const Icon = ICON_MAP[badge.icon] || Award;

  return (
    <div
      className={`rounded-2xl p-5 border transition-all ${
        badge.unlocked
          ? "bg-[#17233B] border-violet-500/40 shadow-lg shadow-violet-500/5"
          : "bg-[#111A2E]/70 border-slate-800 opacity-65"
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className={`p-3 rounded-xl ${
            badge.unlocked ? "bg-violet-500/20 text-violet-400" : "bg-slate-800 text-slate-500"
          }`}
        >
          <Icon className="w-6 h-6" />
        </div>
        {badge.unlocked ? (
          <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/15 text-emerald-400">
            Unlocked
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-full bg-slate-800 text-slate-400">
            <Lock className="w-3 h-3" /> Locked
          </span>
        )}
      </div>
      <h3 className="text-base font-bold text-slate-50 mb-1">{badge.title}</h3>
      <p className="text-sm text-slate-400">{badge.description}</p>
    </div>
  );
}
