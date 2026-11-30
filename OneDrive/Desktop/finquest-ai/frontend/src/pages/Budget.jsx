import React, { useState, useEffect } from 'react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';

const DEFAULT_BUDGET = {
  total: 10000,
  spent: 6200,
};

export default function Budget() {
  const [budget, setBudget] = useState(DEFAULT_BUDGET);
  const [addAmount, setAddAmount] = useState('');

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('budget'));
    if (saved) setBudget(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem('budget', JSON.stringify(budget));
  }, [budget]);

  const remaining = Math.max(0, budget.total - budget.spent);
  const percent = Math.min(100, (budget.spent / budget.total) * 100);

  const handleAdd = () => {
    const val = parseInt(addAmount, 10);
    if (!isNaN(val) && val > 0) {
      setBudget(prev => ({
        ...prev,
        spent: Math.min(prev.total, prev.spent + val),
      }));
      setAddAmount('');
    }
  };

  return (
    <div className="max-w-lg mx-auto p-4">
      <Card title="Budget Tracker" className="bg-hud-panel/70">
        <p className="text-hud-muted">Total Budget: ₹{budget.total}</p>
        <p className="text-hud-muted mt-2">Spent: ₹{budget.spent}</p>
        <p className="text-hud-muted mt-2">Remaining: ₹{remaining}</p>
        <ProgressBar percent={percent} color="bg-hud-cyan" />
        <div className="mt-4 flex space-x-2">
          <Input placeholder="Add expense (₹)" value={addAmount} onChange={e => setAddAmount(e.target.value)} />
          <Button onClick={handleAdd}>Add</Button>
        </div>
      </Card>
    </div>
  );
}
