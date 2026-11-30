import React, { useId } from 'react';

const SIZE_PRESETS = {
  sm: {
    icon: 'h-8 w-8',
    wordmark: 'text-base',
    aiBadge: 'text-[10px] px-1.5 py-0.5',
    subtitle: 'text-[9px]',
    gap: 'gap-2',
  },
  md: {
    icon: 'h-10 w-10',
    wordmark: 'text-xl',
    aiBadge: 'text-[11px] px-1.5 py-0.5',
    subtitle: 'text-[10px]',
    gap: 'gap-2.5',
  },
  lg: {
    icon: 'h-12 w-12',
    wordmark: 'text-2xl',
    aiBadge: 'text-xs px-2 py-0.5',
    subtitle: 'text-[11px]',
    gap: 'gap-3',
  },
};

/**
 * FinQuest AI cyber-HUD emblem (tactical shield + quest diamond + spark) and wordmark.
 */
export default function Logo({
  size = 'md',
  showWordmark = true,
  subtitle = 'QUEST HUD',
  className = '',
}) {
  const uid = useId().replace(/:/g, '');
  const preset = SIZE_PRESETS[size] || SIZE_PRESETS.md;

  const gradPrimary = `fq-grad-${uid}`;
  const gradCore = `fq-core-${uid}`;
  const glowFilter = `fq-glow-${uid}`;

  return (
    <div className={`inline-flex items-center select-none ${preset.gap} ${className}`}>
      <div className="relative flex items-center justify-center shrink-0">
        {/* Ambient neon halo */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-xl bg-gradient-to-tr from-hud-violet/35 to-hud-cyan/30 blur-md opacity-80"
        />

        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`relative ${preset.icon} drop-shadow-[0_0_10px_rgba(139,92,246,0.45)]`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradPrimary} x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="55%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
            <linearGradient id={gradCore} x1="16" y1="12" x2="32" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
            <filter id={glowFilter} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Tactical shield outer shell */}
          <path
            d="M24 3.5L40.5 9.8C41.4 10.1 42 11 42 12V23.2C42 33.1 34.9 41 24 44.5C13.1 41 6 33.1 6 23.2V12C6 11 6.6 10.1 7.5 9.8L24 3.5Z"
            fill="#0B1020"
            stroke={`url(#${gradPrimary})`}
            strokeWidth="2.2"
          />

          {/* Inner chamfered HUD bevel */}
          <path
            d="M24 7.5L38 12.8V23C38 30.8 32.3 37.2 24 40.2C15.7 37.2 10 30.8 10 23V12.8L24 7.5Z"
            fill="#111830"
            stroke="rgba(167, 139, 250, 0.25)"
            strokeWidth="1"
          />

          {/* Quest diamond frame */}
          <path
            d="M24 11.5L34.5 22.5L24 35.5L13.5 22.5L24 11.5Z"
            fill="rgba(139, 92, 246, 0.14)"
            stroke={`url(#${gradPrimary})`}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Ascending spark / bolt core */}
          <path
            d="M25.6 15.2L19.4 23.4H24.2L22.4 31.8L29 22.6H24.2L25.6 15.2Z"
            fill={`url(#${gradCore})`}
            filter={`url(#${glowFilter})`}
          />

          {/* Top tactical visor pip */}
          <circle cx="24" cy="9.2" r="1.15" fill="#22D3EE" />
        </svg>
      </div>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-display font-bold tracking-tight text-hud-text ${preset.wordmark}`}
            >
              Fin
              <span className="bg-gradient-to-r from-hud-violet-bright via-hud-violet to-hud-cyan-bright bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(6,182,212,0.35)]">
                Quest
              </span>
            </span>

            <span
              className={`font-hud-num font-bold uppercase tracking-wider rounded border border-hud-cyan/40 bg-gradient-to-r from-hud-violet/25 to-hud-cyan/25 text-hud-cyan-bright shadow-[0_0_12px_-2px_rgba(6,182,212,0.45)] ${preset.aiBadge}`}
            >
              AI
            </span>
          </div>

          {subtitle && (
            <span
              className={`mt-1 font-mono uppercase tracking-[0.22em] text-hud-muted/80 ${preset.subtitle}`}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
