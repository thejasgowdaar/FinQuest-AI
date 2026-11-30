import React, { useState, useEffect } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import ProgressBar from '../components/ui/ProgressBar';

// Sample savings goals
const DEFAULT_GOALS = [
  { id: 1, title: 'Laptop Vault', target: 30000, saved: 12000 },
  { id: 2, title: 'Emergency Fund', target: 20000, saved: 5000 },
];

export default function Savings() {
  const [goals, setGoals] = useState(DEFAULT_GOALS);
  const [newAmount, setNewAmount] = useState({}); // {goalId: amount}

  // Load from localStorage (fallback to defaults)
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('savingsGoals'));
    if (stored) setGoals(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem('savingsGoals', JSON.stringify(goals));
  }, [goals]);

  const handleAdd = (id) => {
    const amount = parseInt(newAmount[id] || '0', 10);
    if (amount > 0) {
      setGoals((prev) =>
        prev.map((g) =>
          g.id === id
            ? { ...g, saved: Math.min(g.target, g.saved + amount) }
            : g
        )
      );
      setNewAmount((prev) => ({ ...prev, [id]: '' }));
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 p-4">
      <h1 className="text-2xl font-display text-hud-text mb-4">Savings Goals</h1>
      {goals.map((g) => {
        const percent = Math.min(100, (g.saved / g.target) * 100);
        return (
          <Card key={g.id} title={g.title} className="bg-hud-panel/70">
            <p className="text-hud-muted">Target: ₹{g.target.toLocaleString()}</p>
            <p className="text-hud-muted mt-1">Saved: ₹{g.saved.toLocaleString()}</p>
            <ProgressBar percent={percent} color="bg-hud-violet" className="mt-2" />
            <div className="flex items-center mt-3 space-x-2">
              <Input
                placeholder="Add ₹"
                value={newAmount[g.id] || ''}
                onChange={(e) =>
                  setNewAmount((prev) => ({ ...prev, [g.id]: e.target.value }))
                }
              />
              <Button onClick={() => handleAdd(g.id)}>Boost</Button>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
