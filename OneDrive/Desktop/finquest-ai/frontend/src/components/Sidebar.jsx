import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import Logo from './Logo';

function NavIcon({ name, className = 'h-5 w-5' }) {
  const props = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.75',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    'aria-hidden': 'true',
  };

  switch (name) {
    case 'dashboard':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="9" rx="1.5" />
          <rect x="14" y="3" width="7" height="5" rx="1.5" />
          <rect x="14" y="12" width="7" height="9" rx="1.5" />
          <rect x="3" y="16" width="7" height="5" rx="1.5" />
        </svg>
      );
    case 'learning':
      return (
        <svg {...props}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16.5a1.5 1.5 0 0 1-1.5 1.5H6.5A2.5 2.5 0 0 1 4 18.5v-13Z" />
          <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20" />
          <path d="M9 8h6" />
        </svg>
      );
    case 'quiz':
      return (
        <svg {...props}>
          <path d="M13 2L4.5 13.5H11L10 22L19.5 10.5H13L13 2Z" />
        </svg>
      );
    case 'tutor':
      return (
        <svg {...props}>
          <path d="M12 3v3" />
          <rect x="4" y="7" width="16" height="12" rx="3" />
          <path d="M9 12h.01M15 12h.01" strokeWidth="2.4" />
          <path d="M9 15.5c1 .7 2 .9 3 .9s2-.2 3-.9" />
          <path d="M2 13h2M20 13h2" />
        </svg>
      );
    case 'budget':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M3 10h18" />
          <path d="M16 14.5h2.5" />
          <path d="M7 14.5h4" />
        </svg>
      );
    case 'savings':
      return (
        <svg {...props}>
          <path d="M12 3l7.5 4.2v9.6L12 21l-7.5-4.2V7.2L12 3Z" />
          <path d="M12 8.5v7" />
          <path d="M9.5 11.2 12 8.5l2.5 2.7" />
        </svg>
      );
    case 'achievements':
      return (
        <svg {...props}>
          <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
          <path d="M7 6H4.5a1.5 1.5 0 0 0-1.5 1.5v1A3.5 3.5 0 0 0 6.5 12H7" />
          <path d="M17 6h2.5A1.5 1.5 0 0 1 21 7.5v1a3.5 3.5 0 0 1-3.5 3.5H17" />
          <path d="M12 14v4" />
          <path d="M8 21h8" />
        </svg>
      );
    case 'leaderboard':
      return (
        <svg {...props}>
          <path d="M4 20V11h4v9" />
          <path d="M10 20V5h4v15" />
          <path d="M16 20v-7h4v7" />
          <path d="M3 20h18" />
        </svg>
      );
    case 'profile':
      return (
        <svg {...props}>
          <circle cx="12" cy="8.5" r="3.5" />
          <path d="M5 19.5a7 7 0 0 1 14 0" />
        </svg>
      );
    case 'settings':
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
        </svg>
      );
  }
}

export const NAV_GROUPS = [
  {
    sector: 'Command Deck',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
      { label: 'Learning', path: '/learning', icon: 'learning' },
      { label: 'Quiz', path: '/quiz', icon: 'quiz', badge: 'XP' },
      { label: 'AI Tutor', path: '/tutor', icon: 'tutor', badge: 'AI' },
    ],
  },
  {
    sector: 'Vault & Quests',
    items: [
      { label: 'Budget', path: '/budget', icon: 'budget' },
      { label: 'Savings', path: '/savings', icon: 'savings' },
    ],
  },
  {
    sector: 'Arena & Identity',
    items: [
      { label: 'Achievements', path: '/achievements', icon: 'achievements' },
      { label: 'Leaderboard', path: '/leaderboard', icon: 'leaderboard' },
      { label: 'Profile', path: '/profile', icon: 'profile' },
      { label: 'Settings', path: '/settings', icon: 'settings' },
    ],
  },
];

const ALL_ROUTES = NAV_GROUPS.flatMap((group) =>
  group.items.map((item) => ({ ...item, sector: group.sector }))
);

export function getRouteMeta(pathname) {
  const match = ALL_ROUTES.find(
    (route) => pathname === route.path || pathname.startsWith(`${route.path}/`)
  );
  return match || { label: 'Command Deck', path: '/dashboard', sector: 'Command Deck' };
}

function formatINR(value) {
  const amount = Number.isFinite(Number(value)) ? Number(value) : 0;
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Responsive cyber-HUD sidebar rail with desktop persistence and mobile drawer support.
 */
export default function Sidebar({
  isOpen = false,
  onClose = () => {},
  player = {
    name: 'Aarav Sharma',
    rank: 'Quest Tactician',
    level: 4,
    balance: 4250,
  },
  className = '',
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const initials = (player?.name || 'FQ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  return (
    <>
      {/* Mobile backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-hud-abyss/75 backdrop-blur-sm transition-opacity duration-200 lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      <aside
        aria-label="Primary Quest Navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-hud-violet/20 bg-hud-abyss/95 backdrop-blur-xl transition-transform duration-200 ease-out lg:static lg:z-auto lg:translate-x-0 ${
          isOpen ? 'translate-x-0 shadow-hud-glow' : '-translate-x-full'
        } ${className}`}
      >
        {/* Subtle cyber grid texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hud-grid-bg opacity-45"
        />

        {/* Top Brand Header */}
        <div className="relative flex h-16 items-center justify-between border-b border-hud-violet/15 px-4">
          <NavLink
            to="/dashboard"
            onClick={onClose}
            className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan"
          >
            <Logo size="md" subtitle="COMMAND DECK" />
          </NavLink>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-hud-violet/25 bg-hud-panel/80 text-hud-muted transition hover:border-hud-cyan/50 hover:text-hud-text lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Navigation Groups */}
        <nav className="relative flex-1 space-y-5 overflow-y-auto px-3 py-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.sector}>
              <div className="mb-2 flex items-center gap-2 px-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-hud-cyan/80 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-hud-muted/75">
                  {group.sector}
                </span>
              </div>

              <ul className="space-y-1">
                {group.items.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/dashboard'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `group relative flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-hud-cyan ${
                          isActive
                            ? 'hud-active-pill text-hud-text'
                            : 'border border-transparent text-hud-muted hover:translate-x-0.5 hover:border-hud-violet/20 hover:bg-hud-panel/70 hover:text-hud-text'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {/* Active neon highlight rail */}
                          <span
                            aria-hidden="true"
                            className={`absolute left-0 top-1/2 -translate-y-1/2 rounded-r-full transition-all duration-200 ${
                              isActive
                                ? 'h-6 w-1 bg-gradient-to-b from-hud-cyan-bright to-hud-violet shadow-[0_0_12px_rgba(34,211,238,0.85)]'
                                : 'h-0 w-1 bg-transparent group-hover:h-4 group-hover:bg-hud-violet/50'
                            }`}
                          />

                          <span className="flex items-center gap-3 pl-1">
                            <NavIcon
                              name={item.icon}
                              className={`h-[18px] w-[18px] transition-colors ${
                                isActive
                                  ? 'text-hud-cyan-bright drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]'
                                  : 'text-hud-muted group-hover:text-hud-violet-bright'
                              }`}
                            />
                            <span className="tracking-tight">{item.label}</span>
                          </span>

                          {item.badge ? (
                            <span
                              className={`font-hud-num rounded-md px-1.5 py-0.5 text-[10px] font-bold tracking-wider transition-colors ${
                                item.badge === 'AI'
                                  ? 'border border-hud-cyan/40 bg-hud-cyan/15 text-hud-cyan-bright'
                                  : 'border border-hud-violet/40 bg-hud-violet/20 text-hud-violet-bright'
                              }`}
                            >
                              {item.badge}
                            </span>
                          ) : (
                            isActive && (
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-hud-cyan-bright shadow-[0_0_8px_rgba(34,211,238,0.9)]"
                              />
                            )
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Bottom Operative Card */}
        <div className="relative border-t border-hud-violet/15 p-3">
          <div className="hud-card rounded-xl p-3">
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-hud-violet to-hud-cyan font-display text-xs font-bold text-white shadow-hud-violet">
                  {initials}
                  <span
                    title="Active"
                    className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-hud-panel bg-hud-emerald"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-hud-text">
                    {player?.name || 'Operative'}
                  </p>
                  <p className="truncate font-mono text-[10px] uppercase tracking-wider text-hud-cyan-bright">
                    {player?.rank || 'Quest Rookie'}
                  </p>
                </div>
              </div>

              <span className="font-hud-num shrink-0 rounded-md border border-hud-violet/40 bg-hud-violet/20 px-1.5 py-0.5 text-[11px] font-bold text-hud-violet-bright">
                L{String(player?.level ?? 1).padStart(2, '0')}
              </span>
            </div>

            <div className="mt-2.5 flex items-center justify-between border-t border-white/5 pt-2 text-[11px]">
              <span className="text-hud-muted">Vault Balance</span>
              <span className="font-hud-num font-semibold text-hud-text">
                ₹{formatINR(player?.balance ?? 0)}
              </span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
