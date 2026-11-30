import React, { useState, useEffect } from 'react';
import Card from '../components/ui/Card';
import ProgressBar from '../components/ui/ProgressBar';

// Sample leaderboard data (player, XP, rank)
const DEFAULT_PLAYERS = [
  { id: 1, name: 'Demo Player', xp: 450, rank: 5 },
  { id: 2, name: 'Aarav', xp: 620, rank: 3 },
  { id: 3, name: 'Neha', xp: 780, rank: 1 },
];

export default function Leaderboard() {
  const [players, setPlayers] = useState(DEFAULT_PLAYERS);

  // Load persisted data
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('leaderboard'));
    if (stored) setPlayers(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem('leaderboard', JSON.stringify(players));
  }, [players]);

  // Sort by XP descending
  const sorted = [...players].sort((a, b) => b.xp - a.xp);

  const maxXp = Math.max(...sorted.map(p => p.xp), 1000);

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <Card title="Leaderboard" className="bg-hud-panel/70">
        <ul className="space-y-3">
          {sorted.map((p, idx) => (
            <li key={p.id}>
              <Card className="bg-hud-abyss/50 p-3 flex items-center justify-between">
                <div>
                  <span className="font-display text-hud-text">#{idx + 1} {p.name}</span>
                  <span className="text-hud-muted block">XP: {p.xp}</span>
                </div>
                <ProgressBar percent={(p.xp / maxXp) * 100} color="bg-hud-violet" className="w-32" />
              </Card>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
