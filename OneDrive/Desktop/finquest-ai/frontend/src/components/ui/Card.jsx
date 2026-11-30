import React from 'react';

/**
 * Reusable dark‑mode HUD card with glass‑morphism background.
 * Props:
 *   title   – Card heading.
 *   children – Content.
 *   className – Additional tailwind classes.
 */
export default function Card({ title, children, className = '' }) {
  return (
    <div
      className={`backdrop-blur-lg bg-hud-panel/70 border border-white/10 rounded-xl shadow-hud-panel p-4 ${className}`}
    >
      {title && (
        <h2 className="text-xl font-display text-hud-violet-bright mb-3">{title}</h2>
      )}
      {children}
    </div>
  );
}
