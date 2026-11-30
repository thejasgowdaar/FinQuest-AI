import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';

const FEATURES = [
  {
    tag: 'XP ARENA',
    title: 'Gamified Quizzes',
    description:
      'Battle bite-sized financial challenges on UPI safety, CIBIL basics, and compounding to earn instant XP and badges.',
    accent: 'violet',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M13 2L4.5 13.5H11L10 22L19.5 10.5H13V2Z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    tag: 'GEMINI AI',
    title: 'AI Finance Tutor',
    description:
      'Ask doubts in plain English or Hinglish—from "Should I start a ₹500 SIP?" to "How do student credit cards work?"',
    accent: 'cyan',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v3" strokeLinecap="round" />
        <rect x="4" y="7" width="16" height="12" rx="3" />
        <path d="M9 12h.01M15 12h.01" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M9 15.5c1 .7 2 .9 3 .9s2-.2 3-.9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    tag: 'BUDGET OPS',
    title: 'Smart ₹ Budget Simulator',
    description:
      'Allocate hostel rent, mess fees, metro rides, and weekend chai runs without blowing your monthly allowance.',
    accent: 'violet',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="M3 10h18M7 14.5h4M15.5 14.5h3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    tag: 'VAULT QUEST',
    title: 'Laptop Savings Challenge',
    description:
      'Turn big goals—a ₹30,000 coding laptop, emergency buffer, or semester trip—into visual milestone quests.',
    accent: 'cyan',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3l7.5 4.2v9.6L12 21l-7.5-4.2V7.2L12 3Z" strokeLinejoin="round" />
        <path d="M12 8.5v7M9.5 11.2 12 8.5l2.5 2.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    tag: 'RANKED',
    title: 'XP & Leaderboards',
    description:
      'Maintain daily streaks, climb from Penny Rookie to Rupee Grandmaster, and compete cleanly with campus peers.',
    accent: 'violet',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 20V11h4v9M10 20V5h4v15M16 20v-7h4v7M3 20h18" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    tag: '5-MIN PLAYBOOK',
    title: 'Bite-Sized INR Modules',
    description:
      'Zero jargon walls. Learn UPI fraud defense, PPF vs Mutual Funds, and first-salary tax basics in 5-minute missions.',
    accent: 'cyan',
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16.5a1.5 1.5 0 0 1-1.5 1.5H6.5A2.5 2.5 0 0 1 4 18.5v-13Z" />
        <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M9 8h6" strokeLinecap="round" />
      </svg>
    ),
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Deploy Your Operative Profile',
    description:
      'Choose your student or young-earner track, set your monthly ₹ allowance or stipend, and pick your first target gear.',
    badge: '60s Setup',
  },
  {
    step: '02',
    title: 'Clear Daily Money Quests',
    description:
      'Log daily UPI spends, ace 5-minute INR quizzes, and ask the Gemini AI Tutor before making real-world money decisions.',
    badge: '+XP Per Action',
  },
  {
    step: '03',
    title: 'Unlock Ranks & Real Savings',
    description:
      'Watch your Laptop Vault fill up alongside your XP bar—building disciplined habits that outlast college.',
    badge: 'Level Up',
  },
];

const RANK_TIERS = [
  { level: 'LVL 01', title: 'Penny Rookie', xp: '0 XP', perk: 'Starter Budget HUD' },
  { level: 'LVL 02', title: 'Budget Apprentice', xp: '300 XP', perk: 'Laptop Vault Unlocked' },
  { level: 'LVL 05', title: 'SIP Strategist', xp: '1,200 XP', perk: 'Compounding Lab & Streak Shield' },
  { level: 'LVL 10', title: 'Rupee Grandmaster', xp: '3,500 XP', perk: 'Hall of Fame Emblem' },
];

const BUDGET_PRESETS = [
  { label: '₹8,000 Hostel', amount: 8000 },
  { label: '₹15,000 Intern', amount: 15000 },
  { label: '₹30,000 First Job', amount: 30000 },
];

function formatINR(value) {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
}

export default function Landing() {
  const [previewTab, setPreviewTab] = useState('mission');
  const [previewXp, setPreviewXp] = useState(450);
  const [quizAnswered, setQuizAnswered] = useState(null);
  const [laptopSaved, setLaptopSaved] = useState(12000);
  const [simBudget, setSimBudget] = useState(15000);

  const laptopTarget = 30000;
  const laptopPercent = Math.min(100, Math.round((laptopSaved / laptopTarget) * 100));
  const previewLevel = previewXp >= 600 ? 3 : 2;
  const previewMaxXp = previewLevel === 3 ? 900 : 600;
  const previewXpPct = Math.min(100, Math.round((previewXp / previewMaxXp) * 100));

  const needsAmt = Math.round(simBudget * 0.5);
  const wantsAmt = Math.round(simBudget * 0.3);
  const vaultAmt = simBudget - needsAmt - wantsAmt;

  const handlePreviewQuizPick = (optionIndex) => {
    if (quizAnswered !== null) return;
    setQuizAnswered(optionIndex);
    if (optionIndex === 1) {
      setPreviewXp((prev) => prev + 60);
    }
  };

  const handleSimulateBoost = () => {
    setLaptopSaved((prev) => Math.min(laptopTarget, prev + 1500));
    setPreviewXp((prev) => prev + 40);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-hud-void text-hud-text">
      {/* Ambient cyber-grid & neon background glows */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 hud-grid-bg opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-hud-violet/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-48 right-1/5 h-80 w-80 rounded-full bg-hud-cyan/15 blur-[120px]"
      />

      {/* SECTION 1: Top HUD Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-hud-violet/20 bg-hud-void/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan">
            <Logo size="md" subtitle="FINTECH QUEST OS" />
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-hud-muted">
            <a href="#features" className="transition hover:text-hud-cyan-bright">
              Features
            </a>
            <a href="#how-it-works" className="transition hover:text-hud-cyan-bright">
              How It Works
            </a>
            <a href="#simulator" className="transition hover:text-hud-cyan-bright">
              ₹ Simulator
            </a>
            <a href="#ranks" className="transition hover:text-hud-cyan-bright">
              Ranks
            </a>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              to="/login"
              className="rounded-xl border border-hud-violet/35 bg-hud-panel/80 px-3.5 py-2 text-xs font-semibold text-hud-text transition hover:border-hud-cyan/60 hover:text-hud-cyan-bright sm:text-sm"
            >
              Demo Login
            </Link>
            <Link
              to="/register"
              className="hud-btn-primary rounded-xl px-4 py-2 text-xs font-semibold sm:text-sm"
            >
              Start Quest
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* SECTION 2: Hero & Interactive Quest HUD Preview */}
        <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-hud-cyan/35 bg-hud-cyan/10 px-3.5 py-1.5 shadow-[0_0_20px_-6px_rgba(6,182,212,0.5)]">
                <span className="h-2 w-2 rounded-full bg-hud-cyan-bright animate-hud-pulse" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-hud-cyan-bright">
                  SEASON 01 • INDIAN STUDENT COMMAND DECK
                </span>
              </div>

              <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-hud-text sm:text-5xl lg:text-6xl">
                Turn Your{' '}
                <span className="hud-text-gradient">₹ Money Habits</span>{' '}
                Into an Epic Quest.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-hud-muted sm:text-lg">
                Master hostel budgets, dodge UPI traps, fund your ₹30,000 laptop goal, and learn
                investing with an AI finance co-pilot—built as a sleek tactical game for Indian
                college students and young earners.
              </p>

              {/* Primary Hero CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/register"
                  className="hud-btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold tracking-wide sm:text-base"
                >
                  <span>Start Free Quest</span>
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>

                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-xl border border-hud-violet/40 bg-hud-panel/80 px-6 py-3.5 text-sm font-semibold text-hud-text backdrop-blur-md transition hover:border-hud-cyan/60 hover:bg-hud-elevated/80 hover:text-hud-cyan-bright sm:text-base"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 text-hud-cyan-bright" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="6 4 20 12 6 20 6 4" strokeLinejoin="round" />
                  </svg>
                  <span>Try Demo Account</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-hud-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-hud-emerald" />
                  Zero ads or spam
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-hud-violet-bright" />
                  100% INR (₹) & UPI native
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-hud-cyan-bright" />
                  Instant demo mode
                </span>
              </div>
            </div>

            {/* Interactive Quest HUD Preview Card */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl border border-hud-violet/35 bg-hud-panel/85 p-5 shadow-hud-glow backdrop-blur-xl sm:p-6">
                {/* HUD Corner Brackets */}
                <div aria-hidden="true" className="pointer-events-none absolute -left-px -top-px h-5 w-5 rounded-tl-2xl border-l-2 border-t-2 border-hud-cyan-bright" />
                <div aria-hidden="true" className="pointer-events-none absolute -right-px -bottom-px h-5 w-5 rounded-br-2xl border-b-2 border-r-2 border-hud-violet-bright" />

                {/* Preview Card Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-hud-violet to-hud-cyan font-display text-sm font-bold text-white shadow-hud-violet">
                      L{String(previewLevel).padStart(2, '0')}
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-hud-cyan-bright">
                        LIVE HUD PREVIEW
                      </p>
                      <h2 className="font-display text-base font-bold text-hud-text">
                        {previewLevel === 3 ? 'UPI Tactician' : 'Budget Apprentice'}
                      </h2>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-hud-num rounded-full border border-hud-amber/40 bg-hud-amber/10 px-2.5 py-1 text-xs font-bold text-hud-amber">
                      5D STREAK
                    </span>
                    <span className="font-hud-num rounded-full border border-hud-violet/40 bg-hud-violet/15 px-2.5 py-1 text-xs font-bold text-hud-violet-bright">
                      {previewXp} XP
                    </span>
                  </div>
                </div>

                {/* Live XP Progress */}
                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-mono uppercase tracking-wider text-hud-muted">
                      Level Progress
                    </span>
                    <span className="font-hud-num font-semibold text-hud-text">
                      {previewXp} / {previewMaxXp} XP
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-hud-void ring-1 ring-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-hud-violet via-indigo-400 to-hud-cyan-bright transition-all duration-300"
                      style={{ width: `${previewXpPct}%` }}
                    />
                  </div>
                </div>

                {/* Interactive Mode Tabs */}
                <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-hud-void/80 p-1 ring-1 ring-white/5">
                  {[
                    { id: 'mission', label: 'Daily Quiz' },
                    { id: 'vault', label: 'Laptop Vault' },
                    { id: 'budget', label: '₹ Pulse' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPreviewTab(tab.id)}
                      className={`rounded-lg py-2 font-mono text-xs font-semibold transition ${
                        previewTab === tab.id
                          ? 'bg-gradient-to-r from-hud-violet/30 to-hud-cyan/25 text-hud-text ring-1 ring-hud-cyan/40'
                          : 'text-hud-muted hover:text-hud-text'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <div className="mt-4 rounded-xl border border-white/10 bg-hud-void/70 p-4">
                  {previewTab === 'mission' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-hud-cyan-bright">
                          QUEST #04 • UPI SHIELD
                        </span>
                        <span className="font-hud-num text-xs font-bold text-hud-emerald">
                          +60 XP
                        </span>
                      </div>
                      <p className="text-sm font-medium text-hud-text">
                        Someone sends you a "Collect Money" UPI request to refund ₹500. What happens if you enter your PIN?
                      </p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {[
                          '₹500 gets credited to my bank',
                          '₹500 gets debited from my bank',
                        ].map((option, idx) => {
                          const selected = quizAnswered === idx;
                          const isCorrect = idx === 1;
                          let style =
                            'border-hud-violet/25 bg-hud-panel/80 text-hud-muted hover:border-hud-cyan/50 hover:text-hud-text';
                          if (quizAnswered !== null) {
                            if (isCorrect) {
                              style = 'border-hud-emerald/60 bg-hud-emerald/15 text-hud-emerald';
                            } else if (selected) {
                              style = 'border-hud-rose/60 bg-hud-rose/15 text-hud-rose';
                            }
                          }
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => handlePreviewQuizPick(idx)}
                              className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${style}`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                      {quizAnswered !== null && (
                        <p className="text-xs text-hud-cyan-bright">
                          {quizAnswered === 1
                            ? 'Critical hit! Entering a UPI PIN only approves outgoing money. (+60 XP awarded above)'
                            : 'Watch out! A UPI PIN always authorizes debit. Try the vault tab next!'}
                        </p>
                      )}
                    </div>
                  )}

                  {previewTab === 'vault' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-widest text-hud-cyan-bright">
                            PRIMARY SAVINGS QUEST
                          </p>
                          <p className="text-sm font-bold text-hud-text">
                            Coding Laptop Fund
                          </p>
                        </div>
                        <span className="font-hud-num text-sm font-bold text-hud-cyan-bright">
                          {laptopPercent}%
                        </span>
                      </div>

                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-hud-panel">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-hud-cyan to-hud-emerald transition-all duration-300"
                          style={{ width: `${laptopPercent}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-xs">
                        <span className="font-hud-num text-hud-text">
                          ₹{formatINR(laptopSaved)} saved
                        </span>
                        <span className="font-hud-num text-hud-muted">
                          Target: ₹{formatINR(laptopTarget)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={handleSimulateBoost}
                        disabled={laptopSaved >= laptopTarget}
                        className="w-full rounded-lg border border-hud-cyan/40 bg-hud-cyan/15 py-2 font-mono text-xs font-bold text-hud-cyan-bright transition hover:bg-hud-cyan/25 disabled:opacity-50"
                      >
                        {laptopSaved >= laptopTarget
                          ? 'GOAL UNLOCKED! ₹30,000 REACHED'
                          : '+ SIMULATE ₹1,500 STASH (+40 XP)'}
                      </button>
                    </div>
                  )}

                  {previewTab === 'budget' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-hud-violet-bright">
                          MONTHLY HEALTH • ₹10,000 CAP
                        </span>
                        <span className="rounded bg-hud-emerald/15 px-2 py-0.5 font-mono text-[10px] font-bold text-hud-emerald">
                          SHIELD ACTIVE
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="rounded-lg bg-hud-panel/80 p-2.5">
                          <p className="text-[10px] text-hud-muted">Hostel & Mess</p>
                          <p className="font-hud-num mt-0.5 text-sm font-bold text-hud-text">₹4,500</p>
                        </div>
                        <div className="rounded-lg bg-hud-panel/80 p-2.5">
                          <p className="text-[10px] text-hud-muted">UPI & Travel</p>
                          <p className="font-hud-num mt-0.5 text-sm font-bold text-hud-amber">₹1,700</p>
                        </div>
                        <div className="rounded-lg bg-hud-panel/80 p-2.5">
                          <p className="text-[10px] text-hud-muted">Remaining</p>
                          <p className="font-hud-num mt-0.5 text-sm font-bold text-hud-emerald">₹3,800</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Telemetry Proof Strip */}
        <section className="border-y border-hud-violet/15 bg-hud-abyss/65 py-6">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
            {[
              { value: '12+', label: 'India-First Quest Modules' },
              { value: '₹500', label: 'Micro-Goal Starting Point' },
              { value: '24/7', label: 'Gemini AI Finance Mentor' },
              { value: '5 MIN', label: 'Daily Playable Lessons' },
            ].map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <p className="font-hud-num text-2xl font-bold text-hud-cyan-bright sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-hud-muted sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: 6-Card Feature Grid */}
        <section id="features" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-hud-cyan-bright">
              ARSENAL // CORE SYSTEMS
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-hud-text sm:text-4xl">
              Six Tactical Tools Built for Indian Campus & Early Career Life
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-hud-muted sm:text-base">
              No boring spreadsheets or US-centric retirement jargon. Every quest uses ₹, UPI, and
              real scenarios you face between classes and internships.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const isCyan = feature.accent === 'cyan';
              return (
                <article
                  key={feature.title}
                  className="hud-card group flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                          isCyan
                            ? 'border-hud-cyan/40 bg-hud-cyan/15 text-hud-cyan-bright shadow-hud-cyan'
                            : 'border-hud-violet/40 bg-hud-violet/15 text-hud-violet-bright shadow-hud-violet'
                        }`}
                      >
                        {feature.icon}
                      </div>
                      <span
                        className={`font-mono rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          isCyan
                            ? 'bg-hud-cyan/10 text-hud-cyan-bright'
                            : 'bg-hud-violet/15 text-hud-violet-bright'
                        }`}
                      >
                        {feature.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-hud-text transition group-hover:text-hud-cyan-bright">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-hud-muted">
                      {feature.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-1.5 font-mono text-[11px] font-semibold text-hud-muted transition group-hover:text-hud-text">
                    <span>MODULE READY</span>
                    <span className="h-px flex-1 bg-gradient-to-r from-hud-violet/40 to-transparent" />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 5: How It Works (3 Steps) */}
        <section id="how-it-works" className="border-y border-hud-violet/15 bg-hud-abyss/50 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-hud-violet-bright">
                QUEST LOOP // 3 STEPS
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-hud-text sm:text-4xl">
                How FinQuest AI Levels Up Your Wallet
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {HOW_IT_WORKS.map((item) => (
                <div key={item.step} className="hud-glass relative rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-hud-num text-3xl font-bold text-hud-violet-bright/80">
                      {item.step}
                    </span>
                    <span className="font-mono rounded-full border border-hud-cyan/35 bg-hud-cyan/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-hud-cyan-bright">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-hud-text">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-hud-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: Interactive ₹ Allowance & Goal Simulator */}
        <section id="simulator" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="hud-glass rounded-3xl border border-hud-cyan/25 p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 space-y-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-hud-cyan-bright">
                  INTERACTIVE PREVIEW // 50-30-20 ₹ ENGINE
                </p>
                <h2 className="font-display text-2xl font-bold text-hud-text sm:text-3xl">
                  Test Your Monthly ₹ Split Before Day 1
                </h2>
                <p className="text-sm leading-relaxed text-hud-muted">
                  Pick your allowance or stipend below to preview how FinQuest balances essentials,
                  guilt-free fun, and your Laptop Savings Quest.
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {BUDGET_PRESETS.map((preset) => (
                    <button
                      key={preset.amount}
                      type="button"
                      onClick={() => setSimBudget(preset.amount)}
                      className={`font-hud-num rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                        simBudget === preset.amount
                          ? 'border-hud-cyan-bright bg-hud-cyan/20 text-hud-cyan-bright shadow-hud-cyan'
                          : 'border-hud-violet/30 bg-hud-panel text-hud-muted hover:text-hud-text'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <div className="pt-2">
                  <label htmlFor="budget-slider" className="flex items-center justify-between text-xs text-hud-muted">
                    <span>Monthly Budget</span>
                    <span className="font-hud-num text-sm font-bold text-hud-text">
                      ₹{formatINR(simBudget)}
                    </span>
                  </label>
                  <input
                    id="budget-slider"
                    type="range"
                    min="5000"
                    max="50000"
                    step="1000"
                    value={simBudget}
                    onChange={(e) => setSimBudget(Number(e.target.value))}
                    className="mt-2 h-2 w-full cursor-pointer accent-hud-violet"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
                <div className="rounded-2xl border border-hud-violet/30 bg-hud-void/80 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-hud-violet-bright">
                    50% ESSENTIALS
                  </p>
                  <p className="font-hud-num mt-2 text-2xl font-bold text-hud-text">
                    ₹{formatINR(needsAmt)}
                  </p>
                  <p className="mt-1 text-xs text-hud-muted">Rent, mess, metro & books</p>
                </div>
                <div className="rounded-2xl border border-hud-amber/30 bg-hud-void/80 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-hud-amber">
                    30% LIFESTYLE
                  </p>
                  <p className="font-hud-num mt-2 text-2xl font-bold text-hud-text">
                    ₹{formatINR(wantsAmt)}
                  </p>
                  <p className="mt-1 text-xs text-hud-muted">Chai, outings & OTT</p>
                </div>
                <div className="rounded-2xl border border-hud-emerald/35 bg-hud-emerald/10 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-hud-emerald">
                    20% QUEST VAULT
                  </p>
                  <p className="font-hud-num mt-2 text-2xl font-bold text-hud-emerald">
                    ₹{formatINR(vaultAmt)}
                  </p>
                  <p className="mt-1 text-xs text-hud-muted">
                    Laptop goal in ~{Math.max(1, Math.ceil(30000 / Math.max(1, vaultAmt)))} mos
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: Rank Progression & Launch CTA */}
        <section id="ranks" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Rank Ladder */}
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-hud-violet-bright">
                PROGRESSION LADDER
              </p>
              <h2 className="font-display text-2xl font-bold text-hud-text sm:text-3xl">
                Climb From Penny Rookie to Rupee Grandmaster
              </h2>
              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                {RANK_TIERS.map((tier) => (
                  <div
                    key={tier.level}
                    className="rounded-2xl border border-hud-violet/25 bg-hud-panel/75 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-hud-num rounded-md bg-hud-violet/20 px-2 py-0.5 text-[11px] font-bold text-hud-violet-bright">
                        {tier.level}
                      </span>
                      <span className="font-hud-num text-xs text-hud-cyan-bright">{tier.xp}</span>
                    </div>
                    <p className="mt-2 font-display text-base font-bold text-hud-text">
                      {tier.title}
                    </p>
                    <p className="mt-0.5 text-xs text-hud-muted">{tier.perk}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Final CTA Banner */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-hud-violet/40 bg-gradient-to-br from-hud-violet/20 via-hud-panel to-hud-cyan/15 p-7 shadow-hud-glow">
                <div>
                  <span className="font-mono inline-block rounded-full border border-hud-cyan/40 bg-hud-cyan/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-hud-cyan-bright">
                    PLAYER READY
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-bold text-hud-text sm:text-3xl">
                    Ready to Start Your Financial Quest?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-hud-muted">
                    Launch a fresh operative profile in under a minute or jump straight into the
                    pre-loaded demo HUD.
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Link
                    to="/register"
                    className="hud-btn-primary rounded-xl px-5 py-3 text-center text-sm font-bold"
                  >
                    Start Free Quest
                  </Link>
                  <Link
                    to="/login"
                    className="rounded-xl border border-hud-cyan/40 bg-hud-void/75 px-5 py-3 text-center text-sm font-semibold text-hud-cyan-bright transition hover:bg-hud-cyan/10"
                  >
                    Try Demo Account
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 8: Sleek Cyber-HUD Footer */}
      <footer className="relative z-10 border-t border-hud-violet/20 bg-hud-abyss/90 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <Logo size="sm" subtitle="GAMIFIED FINANCIAL LITERACY" />
            <p className="mt-2 text-xs text-hud-muted">
              Crafted for Indian college students & young earners. Built with React, Tailwind & Gemini AI.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-hud-muted">
            <Link to="/dashboard" className="transition hover:text-hud-cyan-bright">
              Dashboard
            </Link>
            <Link to="/learning" className="transition hover:text-hud-cyan-bright">
              Modules
            </Link>
            <Link to="/quiz" className="transition hover:text-hud-cyan-bright">
              Quizzes
            </Link>
            <Link to="/tutor" className="transition hover:text-hud-cyan-bright">
              AI Tutor
            </Link>
            <Link to="/login" className="transition hover:text-hud-cyan-bright">
              Demo Login
            </Link>
            <Link to="/register" className="transition hover:text-hud-cyan-bright">
              Register
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
