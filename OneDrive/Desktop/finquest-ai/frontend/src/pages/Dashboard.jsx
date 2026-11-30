import React, { Component, createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { awardXP } from '../services/api';

// Safely discover optional AuthContext / Firebase modules if teammates have added them.
let authModules = {};
let firebaseModules = {};
try {
  authModules = import.meta.glob(
    ['../context/AuthContext.{js,jsx,ts,tsx}', '../contexts/AuthContext.{js,jsx,ts,tsx}'],
    { eager: true }
  );
  firebaseModules = import.meta.glob(
    ['../firebase.{js,jsx,ts,tsx}', '../services/firebase.{js,jsx,ts,tsx}', '../config/firebase.{js,jsx,ts,tsx}'],
    { eager: true }
  );
} catch {
  // Non-Vite environments safely fall back to empty module maps.
}

const NullAuthContext = createContext(null);
const firstAuthModule = Object.values(authModules)[0] || {};
const DiscoveredAuthContext = firstAuthModule.AuthContext || NullAuthContext;
const firstFirebaseModule = Object.values(firebaseModules)[0] || {};
const firestoreDb = firstFirebaseModule.db || firstFirebaseModule.firestore || null;

const DEFAULT_STATS = {
  displayName: 'Aarav',
  level: 2,
  rankTitle: 'Budget Apprentice',
  xp: 450,
  nextLevelXp: 600,
  streak: 5,
  budgetTotal: 10000,
  budgetSpent: 6200,
  savingsGoalTitle: 'Laptop Savings Goal',
  savingsSaved: 12000,
  savingsTarget: 30000,
  modulesCompleted: 4,
  modulesTotal: 12,
};

const DEFAULT_MISSIONS = [
  {
    id: 'm-expense',
    title: 'Log today’s chai, canteen & UPI spends',
    sector: 'Budget Ops',
    xpReward: 40,
    completed: true,
    route: '/budget',
  },
  {
    id: 'm-quiz',
    title: 'Clear "UPI & Phishing Shield" 5-question quiz',
    sector: 'XP Arena',
    xpReward: 80,
    completed: false,
    route: '/quiz',
  },
  {
    id: 'm-vault',
    title: 'Stash ₹500 toward Laptop Savings Goal',
    sector: 'Vault Quest',
    xpReward: 60,
    completed: false,
    route: '/savings',
  },
  {
    id: 'm-tutor',
    title: 'Ask Gemini Tutor 1 question on ₹500 SIPs',
    sector: 'AI Co-Pilot',
    xpReward: 30,
    completed: false,
    route: '/tutor',
  },
];

const DEFAULT_CASHFLOW = [
  { month: 'Jun', spending: 7800, savings: 1600 },
  { month: 'Jul', spending: 7200, savings: 2100 },
  { month: 'Aug', spending: 6900, savings: 2400 },
  { month: 'Sep', spending: 6600, savings: 2700 },
  { month: 'Oct', spending: 6400, savings: 3100 },
  { month: 'Nov', spending: 6200, savings: 3800 },
];

const QUICK_ACTIONS = [
  {
    to: '/quiz',
    tag: '+80 XP',
    title: 'Launch Daily Quiz',
    subtitle: 'Test UPI & investing instincts',
    accent: 'violet',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M13 2L4.5 13.5H11L10 22L19.5 10.5H13V2Z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    to: '/budget',
    tag: '₹10K CAP',
    title: 'Track ₹ Budget',
    subtitle: 'Log hostel, mess & UPI spends',
    accent: 'cyan',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="M3 10h18M7 14.5h4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    to: '/savings',
    tag: '40% FUNDED',
    title: 'Laptop Vault',
    subtitle: 'Boost your ₹30,000 goal',
    accent: 'emerald',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3l7.5 4.2v9.6L12 21l-7.5-4.2V7.2L12 3Z" strokeLinejoin="round" />
        <path d="M12 8.5v7M9.5 11.2 12 8.5l2.5 2.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    to: '/tutor',
    tag: 'GEMINI AI',
    title: 'Ask AI Tutor',
    subtitle: 'Instant Hinglish/English clarity',
    accent: 'cyan',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v3" strokeLinecap="round" />
        <rect x="4" y="7" width="16" height="12" rx="3" />
        <path d="M9 12h.01M15 12h.01" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
];

function formatINR(value) {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Number(value) || 0);
}

class ChartErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function FallbackHudChart({ data }) {
  const [hoveredIdx, setHoveredIdx] = useState(data.length - 1);
  const maxVal = Math.max(
    1000,
    ...data.flatMap((d) => [Number(d.spending) || 0, Number(d.savings) || 0])
  );
  const activePoint = data[hoveredIdx] || data[data.length - 1];

  return (
    <div className="space-y-4">
      {/* Interactive Hover Readout */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-hud-void/75 px-3.5 py-2.5 text-xs">
        <span className="font-mono uppercase tracking-wider text-hud-muted">
          {activePoint.month} Telemetry
        </span>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-hud-num font-semibold text-hud-violet-bright">
            <span className="h-2 w-2 rounded-sm bg-hud-violet" />
            Spent: ₹{formatINR(activePoint.spending)}
          </span>
          <span className="inline-flex items-center gap-1.5 font-hud-num font-semibold text-hud-cyan-bright">
            <span className="h-2 w-2 rounded-sm bg-hud-cyan" />
            Saved: ₹{formatINR(activePoint.savings)}
          </span>
        </div>
      </div>

      {/* Dual-Bar Cyber-HUD Chart */}
      <div className="relative h-56 w-full rounded-xl border border-white/5 bg-hud-void/60 p-4">
        {/* Horizontal Gridlines */}
        <div className="pointer-events-none absolute inset-x-4 inset-y-4 flex flex-col justify-between">
          {[1, 0.66, 0.33, 0].map((tick) => (
            <div key={tick} className="flex items-center gap-2">
              <span className="font-hud-num w-12 text-[10px] text-hud-muted/70">
                ₹{formatINR(Math.round(maxVal * tick))}
              </span>
              <span className="h-px flex-1 border-b border-dashed border-white/10" />
            </div>
          ))}
        </div>

        {/* Bars */}
        <div className="relative z-10 ml-14 flex h-full items-end justify-between gap-2 pb-5 pt-2">
          {data.map((item, idx) => {
            const spendH = Math.max(8, Math.round((item.spending / maxVal) * 100));
            const saveH = Math.max(8, Math.round((item.savings / maxVal) * 100));
            const isSelected = idx === hoveredIdx;

            return (
              <button
                key={item.month}
                type="button"
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                onClick={() => setHoveredIdx(idx)}
                className={`group flex h-full flex-1 flex-col items-center justify-end gap-1.5 rounded-lg px-1 transition ${
                  isSelected ? 'bg-white/[0.03]' : ''
                }`}
              >
                <div className="flex h-full w-full items-end justify-center gap-1.5">
                  <div
                    style={{ height: `${spendH}%` }}
                    className={`w-3 sm:w-4 rounded-t-md bg-gradient-to-t from-hud-violet-deep to-hud-violet-bright transition-all duration-300 ${
                      isSelected ? 'shadow-hud-violet' : 'opacity-80 group-hover:opacity-100'
                    }`}
                  />
                  <div
                    style={{ height: `${saveH}%` }}
                    className={`w-3 sm:w-4 rounded-t-md bg-gradient-to-t from-hud-cyan-deep to-hud-cyan-bright transition-all duration-300 ${
                      isSelected ? 'shadow-hud-cyan' : 'opacity-80 group-hover:opacity-100'
                    }`}
                  />
                </div>
                <span
                  className={`font-mono text-[10px] font-semibold ${
                    isSelected ? 'text-hud-cyan-bright' : 'text-hud-muted'
                  }`}
                >
                  {item.month}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function RechartsHudSummary({ recharts, data }) {
  const { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } = recharts;

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.12)" vertical={false} />
          <XAxis
            dataKey="month"
            stroke="#94A3B8"
            tick={{ fill: '#94A3B8', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            stroke="#94A3B8"
            tick={{ fill: '#94A3B8', fontSize: 11 }}
            tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(139, 92, 246, 0.08)' }}
            contentStyle={{
              backgroundColor: '#0B1020',
              borderColor: 'rgba(6, 182, 212, 0.45)',
              borderRadius: '12px',
              color: '#F1F5F9',
              fontSize: '12px',
            }}
            formatter={(value, name) => [
              `₹${formatINR(value)}`,
              name === 'spending' ? 'Monthly Spend' : 'Vault Saved',
            ]}
          />
          <Bar dataKey="spending" fill="#8B5CF6" radius={[6, 6, 0, 0]} maxBarSize={24} />
          <Bar dataKey="savings" fill="#06B6D4" radius={[6, 6, 0, 0]} maxBarSize={24} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/**
 * FinQuest AI player command dashboard with AuthContext/Firestore sync and fallback demo state.
 */
export default function Dashboard({ user: userProp, stats: statsProp, cashflowData }) {
  const authContextValue = useContext(DiscoveredAuthContext);
  const activeUser = userProp || authContextValue?.user || authContextValue?.currentUser || null;

  const [stats, setStats] = useState(() => ({
    ...DEFAULT_STATS,
    ...(activeUser?.displayName ? { displayName: activeUser.displayName } : {}),
    ...(statsProp || {}),
  }));
  const [missions, setMissions] = useState(DEFAULT_MISSIONS);
  const [chartData, setChartData] = useState(cashflowData || DEFAULT_CASHFLOW);
  const [dataMode, setDataMode] = useState(statsProp ? 'LIVE SYNC' : 'DEMO HUD');
  const [rechartsMod, setRechartsMod] = useState(null);

  // Optionally load Recharts at runtime if installed in package.json (never breaks builds if absent).
  useEffect(() => {
    let active = true;
    const pkgName = 'recharts';
    import(/* @vite-ignore */ pkgName)
      .then((mod) => {
        if (active && mod?.ResponsiveContainer && mod?.BarChart) {
          setRechartsMod(mod);
        }
      })
      .catch(() => {
        // Fallback cyber-HUD SVG chart remains active when Recharts is not installed.
      });
    return () => {
      active = false;
    };
  }, []);

  // Optionally sync live user stats from Firestore when Firebase & authenticated user exist.
  useEffect(() => {
    if (!activeUser?.uid || !firestoreDb) {
      if (activeUser?.displayName) {
        setStats((prev) => ({ ...prev, displayName: activeUser.displayName }));
      }
      return undefined;
    }

    let cancelled = false;
    const firestorePkg = 'firebase/firestore';

    import(/* @vite-ignore */ firestorePkg)
      .then(async ({ doc, getDoc }) => {
        if (!doc || !getDoc) return;
        const snap = await getDoc(doc(firestoreDb, 'users', activeUser.uid));
        if (!cancelled && snap?.exists()) {
          const data = snap.data() || {};
          setStats((prev) => ({
            ...prev,
            displayName: data.displayName || activeUser.displayName || prev.displayName,
            level: Number(data.level) || prev.level,
            rankTitle: data.rankTitle || data.rank || prev.rankTitle,
            xp: Number.isFinite(Number(data.xp)) ? Number(data.xp) : prev.xp,
            nextLevelXp: Number(data.nextLevelXp) || prev.nextLevelXp,
            streak: Number.isFinite(Number(data.streak)) ? Number(data.streak) : prev.streak,
            budgetTotal: Number(data.monthlyBudget || data.budgetTotal) || prev.budgetTotal,
            budgetSpent: Number.isFinite(Number(data.budgetSpent))
              ? Number(data.budgetSpent)
              : prev.budgetSpent,
            savingsGoalTitle: data.primaryGoalTitle || prev.savingsGoalTitle,
            savingsSaved: Number.isFinite(Number(data.savingsSaved))
              ? Number(data.savingsSaved)
              : prev.savingsSaved,
            savingsTarget: Number(data.savingsTarget) || prev.savingsTarget,
            modulesCompleted: Number.isFinite(Number(data.modulesCompleted))
              ? Number(data.modulesCompleted)
              : prev.modulesCompleted,
            modulesTotal: Number(data.modulesTotal) || prev.modulesTotal,
          }));
          if (Array.isArray(data.cashflowHistory) && data.cashflowHistory.length > 0) {
            setChartData(data.cashflowHistory);
          }
          setDataMode('LIVE SYNC');
        }
      })
      .catch(() => {
        // Keep demo fallback gracefully if Firestore rules/network/package aren't ready.
      });

    return () => {
      cancelled = true;
    };
  }, [activeUser]);

  const xpPercent = useMemo(() => {
    const max = Math.max(1, Number(stats.nextLevelXp) || 600);
    return Math.min(100, Math.round((stats.xp / max) * 100));
  }, [stats.xp, stats.nextLevelXp]);

  const budgetRemaining = Math.max(0, stats.budgetTotal - stats.budgetSpent);
  const budgetUsedPct = Math.min(
    100,
    Math.round((stats.budgetSpent / Math.max(1, stats.budgetTotal)) * 100)
  );
  const budgetHealthy = budgetUsedPct <= 75;

  const savingsPct = Math.min(
    100,
    Math.round((stats.savingsSaved / Math.max(1, stats.savingsTarget)) * 100)
  );

  const completedMissionCount = missions.filter((m) => m.completed).length;

  const handleToggleMission = async (missionId) => {
    const target = missions.find((m) => m.id === missionId);
    if (!target) return;

    const nextCompleted = !target.completed;
    setMissions((prev) =>
      prev.map((m) => (m.id === missionId ? { ...m, completed: nextCompleted } : m))
    );
    setStats((prev) => ({
      ...prev,
      xp: Math.max(0, prev.xp + (nextCompleted ? target.xpReward : -target.xpReward)),
    }));

    if (nextCompleted && activeUser?.uid) {
      try {
        await awardXP({
          userId: activeUser.uid,
          amount: target.xpReward,
          source: 'daily_mission',
          metadata: { missionId },
        });
      } catch {
        // Non-blocking in demo/offline state so HUD checklist remains responsive.
      }
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 text-hud-text sm:px-6 lg:px-8">
      {/* HUD Welcome Header with XP & Streak Telemetry */}
      <section className="hud-glass relative overflow-hidden rounded-2xl border border-hud-violet/30 p-5 sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-hud-cyan/15 blur-3xl"
        />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono inline-flex items-center gap-1.5 rounded-full border border-hud-cyan/40 bg-hud-cyan/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-hud-cyan-bright">
                <span className="h-1.5 w-1.5 rounded-full bg-hud-cyan-bright animate-hud-pulse" />
                {dataMode}
              </span>
              <span className="font-hud-num rounded-full border border-hud-violet/40 bg-hud-violet/20 px-2.5 py-0.5 text-[11px] font-bold text-hud-violet-bright">
                LVL {String(stats.level).padStart(2, '0')} • {stats.rankTitle.toUpperCase()}
              </span>
            </div>

            <h1 className="font-display text-2xl font-bold tracking-tight text-hud-text sm:text-3xl">
              Welcome back, <span className="hud-text-gradient">{stats.displayName}</span>
            </h1>
            <p className="text-xs text-hud-muted sm:text-sm">
              You are{' '}
              <span className="font-hud-num font-semibold text-hud-cyan-bright">
                {Math.max(0, stats.nextLevelXp - stats.xp)} XP
              </span>{' '}
              away from Level {stats.level + 1}. Keep your ₹ budget shield intact today.
            </p>
          </div>

          {/* Right Telemetry Block: Streak + XP Bar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5 rounded-xl border border-hud-amber/35 bg-hud-amber/10 px-4 py-2.5">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-hud-amber fill-current" aria-hidden="true">
                <path d="M13.5 2.2c.2 2.4-.9 4.2-2.2 5.7-.9 1-1.8 2-2 3.3-.2 1.2.4 2.4 1.4 3-.4-.9-.2-2 .5-2.7.5-.5 1.1-.8 1.6-1.3.4 1.2 1.4 2 2 3.1.9 1.6.7 3.7-.6 5-1.1 1.2-2.8 1.7-4.5 1.5-2.9-.3-5.2-2.8-5.3-5.7-.1-2.5 1.1-4.7 2.8-6.4 1.6-1.6 3.5-3 4.3-5.2.1-.3.4-.5.7-.5.6 0 1.2.5 1.3 1.2Z" />
              </svg>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-hud-amber/85">
                  Daily Streak
                </p>
                <p className="font-hud-num text-sm font-bold text-hud-amber">
                  {stats.streak} Days Active
                </p>
              </div>
            </div>

            <div className="min-w-[210px] rounded-xl border border-hud-violet/35 bg-hud-void/80 px-4 py-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono uppercase tracking-wider text-hud-muted">XP Meter</span>
                <span className="font-hud-num font-bold text-hud-text">
                  {formatINR(stats.xp)} / {formatINR(stats.nextLevelXp)}
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-hud-panel ring-1 ring-white/5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-hud-violet via-indigo-400 to-hud-cyan-bright transition-all duration-300"
                  style={{ width: `${xpPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 KPI Stat Cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* KPI 1: Level & XP */}
        <article className="hud-card rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-hud-muted">
              Rank & XP
            </span>
            <span className="font-hud-num rounded-md bg-hud-violet/20 px-2 py-0.5 text-[11px] font-bold text-hud-violet-bright">
              LVL {String(stats.level).padStart(2, '0')}
            </span>
          </div>
          <p className="font-hud-num mt-3 text-2xl font-bold text-hud-text">
            {formatINR(stats.xp)} XP
          </p>
          <p className="mt-1 text-xs text-hud-cyan-bright">{stats.rankTitle}</p>
        </article>

        {/* KPI 2: Monthly Budget Health */}
        <article className="hud-card rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-hud-muted">
              Monthly Budget
            </span>
            <span
              className={`font-mono rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                budgetHealthy
                  ? 'bg-hud-emerald/15 text-hud-emerald'
                  : 'bg-hud-amber/15 text-hud-amber'
              }`}
            >
              {budgetHealthy ? 'Healthy' : 'Watch Cap'}
            </span>
          </div>
          <p className="font-hud-num mt-3 text-2xl font-bold text-hud-text">
            ₹{formatINR(budgetRemaining)}
            <span className="ml-1.5 text-xs font-normal text-hud-muted">left</span>
          </p>
          <div className="mt-2.5 flex items-center justify-between text-[11px] text-hud-muted">
            <span className="font-hud-num">
              ₹{formatINR(stats.budgetSpent)} / ₹{formatINR(stats.budgetTotal)}
            </span>
            <span className="font-hud-num text-hud-emerald">{budgetUsedPct}% used</span>
          </div>
        </article>

        {/* KPI 3: Laptop Savings Goal */}
        <article className="hud-card rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-hud-muted">
              {stats.savingsGoalTitle}
            </span>
            <span className="font-hud-num rounded-md bg-hud-cyan/15 px-2 py-0.5 text-[11px] font-bold text-hud-cyan-bright">
              {savingsPct}%
            </span>
          </div>
          <p className="font-hud-num mt-3 text-2xl font-bold text-hud-text">
            ₹{formatINR(stats.savingsSaved)}
            <span className="ml-1.5 text-xs font-normal text-hud-muted">
              / ₹{formatINR(stats.savingsTarget)}
            </span>
          </p>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-hud-void">
            <div
              className="h-full rounded-full bg-gradient-to-r from-hud-cyan to-hud-emerald transition-all duration-300"
              style={{ width: `${savingsPct}%` }}
            />
          </div>
        </article>

        {/* KPI 4: Quests & Modules */}
        <article className="hud-card rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-hud-muted">
              Modules Cleared
            </span>
            <span className="font-hud-num rounded-md bg-hud-amber/15 px-2 py-0.5 text-[11px] font-bold text-hud-amber">
              {stats.streak}D STREAK
            </span>
          </div>
          <p className="font-hud-num mt-3 text-2xl font-bold text-hud-text">
            {stats.modulesCompleted}
            <span className="ml-1 text-sm font-normal text-hud-muted">
              / {stats.modulesTotal}
            </span>
          </p>
          <p className="mt-1 text-xs text-hud-muted">
            {Math.round((stats.modulesCompleted / Math.max(1, stats.modulesTotal)) * 100)}% curriculum
            complete
          </p>
        </article>
      </section>

      {/* Main Split: Chart Visual Summary + Daily Missions Checklist */}
      <section className="grid gap-6 lg:grid-cols-12">
        {/* Spending vs Savings Visual Summary */}
        <div className="hud-glass rounded-2xl p-5 sm:p-6 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-hud-cyan-bright">
                CASHFLOW TELEMETRY
              </p>
              <h2 className="font-display text-lg font-bold text-hud-text">
                Monthly ₹ Spending vs Savings
              </h2>
            </div>

            <div className="flex items-center gap-3 text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-hud-muted">
                <span className="h-2.5 w-2.5 rounded-sm bg-hud-violet" />
                Spending
              </span>
              <span className="inline-flex items-center gap-1.5 text-hud-muted">
                <span className="h-2.5 w-2.5 rounded-sm bg-hud-cyan" />
                Savings
              </span>
            </div>
          </div>

          <ChartErrorBoundary fallback={<FallbackHudChart data={chartData} />}>
            {rechartsMod ? (
              <RechartsHudSummary recharts={rechartsMod} data={chartData} />
            ) : (
              <FallbackHudChart data={chartData} />
            )}
          </ChartErrorBoundary>
        </div>

        {/* Daily Missions Checklist */}
        <div className="hud-glass flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-hud-violet-bright">
                  QUEST LOG
                </p>
                <h2 className="font-display text-lg font-bold text-hud-text">
                  Daily Missions
                </h2>
              </div>
              <span className="font-hud-num rounded-full border border-hud-cyan/35 bg-hud-cyan/10 px-2.5 py-1 text-xs font-bold text-hud-cyan-bright">
                {completedMissionCount} / {missions.length} Cleared
              </span>
            </div>

            <ul className="space-y-2.5">
              {missions.map((mission) => (
                <li key={mission.id}>
                  <div
                    className={`flex items-start justify-between gap-3 rounded-xl border p-3 transition ${
                      mission.completed
                        ? 'border-hud-emerald/35 bg-hud-emerald/10'
                        : 'border-hud-violet/20 bg-hud-void/75 hover:border-hud-cyan/40'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleMission(mission.id)}
                      aria-pressed={mission.completed}
                      className="flex flex-1 items-start gap-3 text-left focus:outline-none"
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                          mission.completed
                            ? 'border-hud-emerald bg-hud-emerald text-hud-void'
                            : 'border-hud-violet/50 bg-hud-panel'
                        }`}
                      >
                        {mission.completed && (
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3">
                            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </span>

                      <div>
                        <p
                          className={`text-sm font-medium ${
                            mission.completed ? 'line-through text-hud-muted' : 'text-hud-text'
                          }`}
                        >
                          {mission.title}
                        </p>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-hud-muted">
                          {mission.sector}
                        </span>
                      </div>
                    </button>

                    <Link
                      to={mission.route}
                      className="font-hud-num shrink-0 rounded-md border border-hud-violet/35 bg-hud-violet/15 px-2 py-0.5 text-[11px] font-bold text-hud-violet-bright transition hover:border-hud-cyan/50 hover:text-hud-cyan-bright"
                    >
                      +{mission.xpReward} XP
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-4 text-[11px] text-hud-muted">
            Tip: Click any mission checkbox to claim its XP reward in your HUD.
          </p>
        </div>
      </section>

      {/* Quick Action Cards */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-hud-text">Quick Deploy Actions</h2>
          <span className="font-mono text-[11px] uppercase tracking-wider text-hud-muted">
            JUMP TO SECTOR
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_ACTIONS.map((action) => {
            const accentStyle =
              action.accent === 'emerald'
                ? 'border-hud-emerald/40 bg-hud-emerald/15 text-hud-emerald'
                : action.accent === 'cyan'
                  ? 'border-hud-cyan/40 bg-hud-cyan/15 text-hud-cyan-bright'
                  : 'border-hud-violet/40 bg-hud-violet/15 text-hud-violet-bright';

            return (
              <Link
                key={action.to}
                to={action.to}
                className="hud-card group flex items-center justify-between rounded-2xl p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accentStyle}`}
                  >
                    {action.icon}
                  </div>
                  <div className="min-w-0">
                    <span className="font-hud-num text-[10px] font-bold uppercase tracking-wider text-hud-cyan-bright">
                      {action.tag}
                    </span>
                    <p className="truncate font-display text-sm font-bold text-hud-text transition group-hover:text-hud-cyan-bright">
                      {action.title}
                    </p>
                    <p className="truncate text-xs text-hud-muted">{action.subtitle}</p>
                  </div>
                </div>

                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0 text-hud-muted transition-transform group-hover:translate-x-1 group-hover:text-hud-cyan-bright"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
