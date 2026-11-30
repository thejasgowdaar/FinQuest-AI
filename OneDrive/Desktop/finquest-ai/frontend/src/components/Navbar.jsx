import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { getRouteMeta } from './Sidebar';

function formatNumber(value) {
  return new Intl.NumberFormat('en-IN').format(Number(value) || 0);
}

/**
 * Top cyber-HUD navigation bar with Level/XP progress pill, streak/status badge, and mobile drawer toggle.
 */
export default function Navbar({
  onMenuClick,
  onToggleSidebar,
  isSidebarOpen = false,
  level = 4,
  xp = 1240,
  nextLevelXp = 1500,
  streak = 7,
  statusText = 'HUD ONLINE',
  userName = 'Aarav',
  pageTitle,
  className = '',
}) {
  const { pathname } = useLocation();
  const routeMeta = getRouteMeta(pathname);
  const handleMenuToggle = onMenuClick || onToggleSidebar || (() => {});

  const safeMaxXp = Math.max(1, Number(nextLevelXp) || 100);
  const safeXp = Math.max(0, Number(xp) || 0);
  const xpPercent = Math.min(100, Math.round((safeXp / safeMaxXp) * 100));

  const initials = (userName || 'FQ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  return (
    <header
      className={`sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-hud-violet/20 bg-hud-void/80 px-4 backdrop-blur-xl sm:px-6 ${className}`}
    >
      {/* Ambient bottom glow hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-hud-cyan/45 to-transparent"
      />

      {/* Left: Mobile Drawer Toggle + Compact Mobile Brand / Desktop Sector Readout */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={handleMenuToggle}
          aria-label="Toggle navigation drawer"
          aria-expanded={isSidebarOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-hud-violet/30 bg-hud-panel/90 text-hud-text shadow-sm transition hover:border-hud-cyan/60 hover:text-hud-cyan-bright focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan lg:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
          </svg>
        </button>

        {/* Mobile Brand */}
        <NavLink to="/dashboard" className="lg:hidden">
          <Logo size="sm" subtitle="" />
        </NavLink>

        {/* Desktop Sector & Active Route HUD Readout */}
        <div className="hidden lg:flex lg:flex-col lg:leading-tight">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-hud-cyan-bright shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-hud-cyan-bright/90">
              SECTOR // {routeMeta.sector}
            </span>
          </div>
          <h1 className="font-display text-lg font-bold tracking-tight text-hud-text">
            {pageTitle || routeMeta.label}
          </h1>
        </div>
      </div>

      {/* Right: Telemetry Pills (Status, Streak, Level + XP, Quick AI & Profile) */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* System / HUD Online Status Pill */}
        <div
          className="hidden xl:inline-flex items-center gap-2 rounded-full border border-hud-emerald/30 bg-hud-emerald/10 px-3 py-1"
          title="Telemetry synchronized"
        >
          <span className="h-2 w-2 rounded-full bg-hud-emerald animate-hud-pulse shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-hud-emerald">
            {statusText}
          </span>
        </div>

        {/* Daily Streak Badge */}
        <div
          className="inline-flex items-center gap-1.5 rounded-full border border-hud-amber/35 bg-hud-amber/10 px-2.5 py-1 text-hud-amber shadow-[0_0_14px_-4px_rgba(245,158,11,0.4)]"
          title={`${streak}-day learning streak`}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 shrink-0 fill-current"
            aria-hidden="true"
          >
            <path d="M13.5 2.2c.2 2.4-.9 4.2-2.2 5.7-.9 1-1.8 2-2 3.3-.2 1.2.4 2.4 1.4 3-.4-.9-.2-2 .5-2.7.5-.5 1.1-.8 1.6-1.3.4 1.2 1.4 2 2 3.1.9 1.6.7 3.7-.6 5-1.1 1.2-2.8 1.7-4.5 1.5-2.9-.3-5.2-2.8-5.3-5.7-.1-2.5 1.1-4.7 2.8-6.4 1.6-1.6 3.5-3 4.3-5.2.1-.3.4-.5.7-.5.6 0 1.2.5 1.3 1.2Z" />
          </svg>
          <span className="font-hud-num text-xs font-bold tracking-tight">
            {streak}D
          </span>
          <span className="hidden md:inline font-mono text-[10px] uppercase tracking-wider text-hud-amber/90">
            STREAK
          </span>
        </div>

        {/* Level + XP Progress Pill */}
        <div
          className="flex items-center gap-2.5 rounded-full border border-hud-violet/35 bg-hud-panel/90 px-2.5 py-1 shadow-[0_0_18px_-6px_rgba(139,92,246,0.45)] sm:px-3"
          aria-label={`Level ${level}, ${safeXp} of ${safeMaxXp} XP`}
        >
          <span className="font-hud-num inline-flex items-center rounded-full bg-gradient-to-r from-hud-violet to-hud-cyan px-2 py-0.5 text-[11px] font-bold text-white shadow-sm">
            LVL {String(level).padStart(2, '0')}
          </span>

          <div className="flex flex-col gap-1 min-w-[72px] sm:min-w-[126px]">
            <div className="flex items-center justify-between gap-2 leading-none">
              <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider text-hud-muted">
                XP
              </span>
              <span className="font-hud-num text-[11px] font-semibold text-hud-text">
                {formatNumber(safeXp)}
                <span className="text-hud-muted">/{formatNumber(safeMaxXp)}</span>
              </span>
            </div>

            <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-hud-void/90 ring-1 ring-white/5">
              <div
                className="relative h-full rounded-full bg-gradient-to-r from-hud-violet via-indigo-400 to-hud-cyan-bright transition-all duration-300"
                style={{ width: `${xpPercent}%` }}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-hud-shimmer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Quick AI Tutor Link */}
        <NavLink
          to="/tutor"
          className={({ isActive }) =>
            `hidden md:inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              isActive
                ? 'border-hud-cyan/60 bg-hud-cyan/15 text-hud-cyan-bright shadow-hud-cyan'
                : 'border-hud-cyan/30 bg-hud-panel/80 text-hud-cyan-bright hover:border-hud-cyan/60 hover:bg-hud-cyan/10'
            }`
          }
        >
          <span className="h-1.5 w-1.5 rounded-full bg-hud-cyan-bright" />
          <span>Ask AI</span>
        </NavLink>

        {/* Profile Avatar Chip */}
        <NavLink
          to="/profile"
          title={`${userName} — Profile`}
          aria-label="Open player profile"
          className={({ isActive }) =>
            `flex h-9 w-9 items-center justify-center rounded-xl border font-display text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan ${
              isActive
                ? 'border-hud-cyan-bright bg-gradient-to-br from-hud-violet to-hud-cyan text-white shadow-hud-cyan'
                : 'border-hud-violet/35 bg-hud-panel text-hud-text hover:border-hud-cyan/60'
            }`
          }
        >
          {initials}
        </NavLink>
      </div>
    </header>
  );
}
