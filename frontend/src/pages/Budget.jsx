import React, { useMemo, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Wallet } from "lucide-react";

const COLORS = ["#8B5CF6", "#38BDF8", "#10B981"];

export default function Budget() {
  const [allowance, setAllowance] = useState(10000);
  const [needsPct, setNeedsPct] = useState(50);
  const [wantsPct, setWantsPct] = useState(30);

  const savingsPct = Math.max(0, 100 - needsPct - wantsPct);

  const breakdown = useMemo(() => {
    const safeAllowance = Number(allowance) || 0;
    return [
      {
        name: "Needs (Mess/Rent)",
        pct: needsPct,
        amount: Math.round((safeAllowance * needsPct) / 100),
      },
      {
        name: "Wants (Food/Fun)",
        pct: wantsPct,
        amount: Math.round((safeAllowance * wantsPct) / 100),
      },
      {
        name: "Savings & SIP",
        pct: savingsPct,
        amount: Math.round((safeAllowance * savingsPct) / 100),
      },
    ];
  }, [allowance, needsPct, wantsPct, savingsPct]);

  const overAllocated = needsPct + wantsPct > 100;

  return (
    <div className="min-h-screen bg-[#0B1020] text-slate-100 px-6 py-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-400 mb-1">
            <Wallet className="w-4 h-4" />
            Interactive Budget Simulator
          </div>
          <h1 className="text-3xl font-bold text-white">Monthly INR Budget Planner</h1>
          <p className="text-sm text-slate-400 mt-1">
            Adjust your monthly allowance and split percentages to test a realistic student budget.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl bg-[#111A2E] border border-slate-800 p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-200 mb-1.5">
                Monthly Allowance / Stipend (Rs.)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={allowance}
                onChange={(e) => setAllowance(Number(e.target.value))}
                className="w-full rounded-lg bg-[#0B1020] border border-slate-700 px-3.5 py-2 text-white focus:outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-300">Needs (Hostel, Mess, Travel)</span>
                <span className="font-semibold text-violet-300">{needsPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={needsPct}
                onChange={(e) => setNeedsPct(Number(e.target.value))}
                className="w-full accent-violet-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-300">Wants (Outings, Shopping, OTT)</span>
                <span className="font-semibold text-sky-300">{wantsPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={wantsPct}
                onChange={(e) => setWantsPct(Number(e.target.value))}
                className="w-full accent-sky-400"
              />
            </div>

            <div className="rounded-lg bg-[#0B1020] border border-slate-800 p-4 flex items-center justify-between">
              <span className="text-sm text-slate-300">Remaining Savings Allocation</span>
              <span
                className={overAllocated ? "text-base font-bold text-rose-400" : "text-base font-bold text-emerald-400"}
              >
                {overAllocated ? "Over 100% - Lower a slider" : savingsPct + "%"}
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-[#111A2E] border border-slate-800 p-6 flex flex-col justify-between space-y-6">
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={breakdown}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0B1020",
                      borderColor: "#334155",
                      color: "#f8fafc",
                    }}
                    formatter={(value) => ["Rs. " + Number(value).toLocaleString("en-IN"), "Amount"]}
                  />
                  <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                    {breakdown.map((entry, idx) => (
                      <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {breakdown.map((item, idx) => (
                <div
                  key={item.name}
                  className="rounded-lg bg-[#0B1020] border border-slate-800 p-3"
                >
                  <div className="text-xs text-slate-400 truncate">{item.name}</div>
                  <div
                    className="text-base font-bold mt-1"
                    style={{ color: COLORS[idx % COLORS.length] }}
                  >
                    Rs. {item.amount.toLocaleString("en-IN")}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
