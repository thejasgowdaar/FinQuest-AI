import React, { useState, useEffect } from 'react';
import Card from '../components/ui/Card';
import ProgressBar from '../components/ui/ProgressBar';
import Button from '../components/ui/Button';

const DEFAULT_MODULES = [
  { id: 1, title: 'Budget Basics', completed: true, xp: 40 },
  { id: 2, title: 'Investing 101', completed: false, xp: 80 },
  { id: 3, title: 'Crypto Risks', completed: false, xp: 60 },
];

export default function Learning() {
  const [modules, setModules] = useState(DEFAULT_MODULES);

  // Load persisted state
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('learningModules'));
    if (stored) setModules(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem('learningModules', JSON.stringify(modules));
  }, [modules]);

  const toggleComplete = (id) => {
    setModules((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, completed: !m.completed } : m
      )
    );
  };

  const completedCount = modules.filter((m) => m.completed).length;
  const total = modules.length;
  const percent = (completedCount / total) * 100;

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <Card title="Learning Modules" className="bg-hud-panel/70">
        <p className="text-hud-muted mb-2">
          Completed {completedCount} of {total} modules
        </p>
        <ProgressBar percent={percent} color="bg-hud-cyan" />
        <ul className="mt-4 space-y-3">
          {modules.map((m) => (
            <li key={m.id}>
              <Card className="bg-hud-abyss/50 p-3 flex justify-between items-center">
                <span className="font-display text-hud-text">{m.title}</span>
                <Button
                  variant={m.completed ? 'primary' : 'secondary'}
                  onClick={() => toggleComplete(m.id)}
                >
                  {m.completed ? 'Mark Incomplete' : 'Mark Complete'}
                </Button>
              </Card>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
