import React from 'react';
/**
 * Simple progress bar with HUD theme.
 * Props:
 *   percent – 0‑100 number.
 *   color   – Tailwind color class (e.g., 'bg-hud-violet').
 */
export default function ProgressBar({ percent = 0, color = 'bg-hud-violet' }) {
  const safePercent = Math.min(100, Math.max(0, percent));
  return (
    <div className="w-full bg-hud-abyss rounded-full h-3 overflow-hidden">
      <div
        className={`h-full ${color} transition-width duration-300`}
        style={{ width: `${safePercent}%` }}
      />
    </div>
  );
}
