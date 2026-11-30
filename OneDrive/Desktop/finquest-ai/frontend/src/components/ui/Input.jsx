import React from 'react';
/**
 * Styled text input for HUD theme.
 * Props: placeholder, value, onChange, type, name
 */
export default function Input({ placeholder, value, onChange, type = 'text', name }) {
  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full rounded-lg bg-hud-abyss/50 border border-white/10 px-3 py-2 text-hud-text placeholder:hud-muted focus:outline-none focus:border-hud-violet transition-colors"
    />
  );
}
