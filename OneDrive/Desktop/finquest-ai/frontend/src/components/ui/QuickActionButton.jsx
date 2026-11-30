import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from './Card';
import Button from './Button';

/**
 * A stylized button that displays a quick‑action tile.
 * Props:
 *   to      – route to navigate to
 *   title   – main label
 *   subtitle – secondary text
 *   tag     – badge (e.g., '+80 XP')
 *   accent  – tailwind color name (e.g., 'violet' or 'cyan')
 *   icon    – optional JSX icon
 */
export default function QuickActionButton({ to, title, subtitle, tag, accent = 'violet', icon }) {
  const navigate = useNavigate();
  const accentBg = `bg-hud-${accent}`;
  const accentBgBright = `bg-hud-${accent}-bright`;
  return (
    <Card className="cursor-pointer hover:shadow-hud-glow transition-shadow" onClick={() => navigate(to)}>
      <div className="flex items-center space-x-3">
        {icon && <div className="text-hud-text text-2xl">{icon}</div>}
        <div className="flex-1">
          <h3 className="text-lg font-display text-hud-text">{title}</h3>
          <p className="text-sm text-hud-muted">{subtitle}</p>
        </div>
        {tag && (
          <span className={`px-2 py-1 rounded text-sm font-medium ${accentBg} text-hud-text`}>{tag}</span>
        )}
      </div>
    </Card>
  );
}
