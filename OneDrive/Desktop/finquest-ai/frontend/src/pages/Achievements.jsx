import React, { useState, useEffect } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const DEFAULT_ACHIEVEMENTS = [
  { id: 1, title: 'First Quiz Completed', xp: 80, unlocked: true },
  { id: 2, title: 'Budget Master', xp: 120, unlocked: false },
  { id: 3, title: 'Savings Streak (5 days)', xp: 100, unlocked: false },
];

export default function Achievements() {
  const [achievements, setAchievements] = useState(DEFAULT_ACHIEVEMENTS);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('achievements'));
    if (stored) setAchievements(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem('achievements', JSON.stringify(achievements));
  }, [achievements]);

  const toggle = (id) => {
    setAchievements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, unlocked: !a.unlocked } : a))
    );
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <Card title="Achievements" className="bg-hud-panel/70">
        <ul className="space-y-3">
          {achievements.map((a) => (
            <li key={a.id}>
              <Card className="bg-hud-abyss/50 p-3 flex justify-between items-center">
                <span className="font-display text-hud-text">
                  {a.title} (+{a.xp} XP)
                </span>
                <Button variant={a.unlocked ? 'primary' : 'secondary'} onClick={() => toggle(a.id)}>
                  {a.unlocked ? 'Locked' : 'Unlock'}
                </Button>
              </Card>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
