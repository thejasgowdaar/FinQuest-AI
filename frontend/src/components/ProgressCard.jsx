import React from "react";
import { CheckCircle2, Clock, Sparkles } from "lucide-react";

export default function ProgressCard({ module, isCompleted, onToggleComplete }) {
  const btnClass =
    "flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition " +
    (isCompleted
      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
      : "bg-[#8B5CF6] hover:bg-violet-500 text-white");

  return (
    <div className="rounded-xl bg-[#111A2E] border border-slate-800 p-5 flex flex-col justify-between gap-4">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-200 font-medium">
            {module.level}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {module.duration}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-white">{module.title}</h3>
        <p className="text-sm text-slate-300 leading-relaxed">{module.summary}</p>
        <p className="text-xs text-cyan-300 bg-cyan-950/40 border border-cyan-800/40 rounded-lg p-2.5">
          {module.keyTakeaway}
        </p>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
        <span className="flex items-center gap-1 text-sm font-medium text-violet-300">
          <Sparkles className="w-4 h-4" />
          +{module.xp} XP
        </span>

        <button type="button" onClick={() => onToggleComplete(module.id)} className={btnClass}>
          <CheckCircle2 className="w-4 h-4" />
          {isCompleted ? "Completed" : "Mark Complete"}
        </button>
      </div>
    </div>
  );
}
