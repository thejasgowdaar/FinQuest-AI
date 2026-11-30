import React from 'react';

/**
 * Reusable button with HUD theme styling.
 * Props:
 *   onClick – click handler
 *   children – button label
 *   variant – 'primary' | 'secondary' (default primary)
 *   className – extra tailwind classes
 */
export default function Button({ onClick, children, variant = 'primary', className = '' }) {
  const base = 'rounded-lg px-4 py-2 font-display transition-colors duration-200 focus:outline-none';
  const styles = {
    primary: 'bg-hud-violet text-hud-text hover:bg-hud-violet-bright shadow-hud-violet',
    secondary: 'bg-hud-cyan text-hud-text hover:bg-hud-cyan-bright shadow-hud-cyan',
  }[variant];
  return (
    <button onClick={onClick} className={`${base} ${styles} ${className}`}>
      {children}
    </button>
  );
}
