import React, { useState } from "react";
import { PiggyBank, PlusCircle } from "lucide-react";

export default function Savings() {
  const [goalName, setGoalName] = useState("Laptop / Exam Emergency Fund");
  const [targetAmount, setTargetAmount] = useState(25000);
  const [savedAmount, setSavedAmount] = useState(6500);
  const [depositInput, setDepositInput] = useState(500);

  const safeTarget = Math.max(1, Number(targetAmount) || 1);
  const progressPct = Math.min(100, Math.round((savedAmount / safeTarget) * 100));
  const remaining = Math.max(0, safeTarget - savedAmount);

  const handleAddDeposit = (e) => {
    e.preventDefault();
    const add = Number(depositInput) || 0;
    if (add > 0) {
      setSavedAmount((prev) => prev + add);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1020] text-slate-100 px-6 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-400 mb-1">
            <PiggyBank className="w-4 h-4" />
            Savings Challenge
          </div>
          <h1 className="text-3xl font-bold text-white">INR Savings Goal Tracker</h1>
          <p className="text-sm text-slate-400 mt-1">
            Set a student goal in rupees and log weekly or monthly deposits to build momentum.
          </p>
        </div>

        <div className="rounded-xl bg-[#111A2E] border border-slate-800 p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Goal Title</label>
              <input
                type="text"
                value={goalName}
                onChange={(e) => setGoalName(e.target.value)}
                className="w-full rounded-lg bg-[#0B1020] border border-slate-700 px-3.5 py-2 text-white focus:outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Target Amount (Rs.)
              </label>
              <input
                type="number"
                min={100}
                step={500}
                value={targetAmount}
                onChange={(e) => setTargetAmount(Number(e.target.value))}
                className="w-full rounded-lg bg-[#0B1020] border border-slate-700 px-3.5 py-2 text-white focus:outline-none focus:border-violet-500"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-semibold text-white">{goalName}</span>
              <span className="font-bold text-emerald-400">{progressPct}%</span>
            </div>

            <div className="w-full h-3.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#8B5CF6] to-emerald-400 transition-all duration-300"
                style={{ width: progressPct + "%" }}
              />
            </div>

            <div className="flex justify-between text-xs text-slate-400 pt-1">
              <span>Saved: Rs. {savedAmount.toLocaleString("en-IN")}</span>
              <span>Remaining: Rs. {remaining.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <form onSubmit={handleAddDeposit} className="flex flex-col sm:flex-row gap-3 pt-2">
            <input
              type="number"
              min={1}
              step={50}
              value={depositInput}
              onChange={(e) => setDepositInput(Number(e.target.value))}
              className="flex-1 rounded-lg bg-[#0B1020] border border-slate-700 px-3.5 py-2 text-white focus:outline-none focus:border-violet-500"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#8B5CF6] hover:bg-violet-500 text-white font-medium transition"
            >
              <PlusCircle className="w-4 h-4" />
              Add Rs. {(Number(depositInput) || 0).toLocaleString("en-IN")}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
