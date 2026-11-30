import React, { useState, useEffect } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';

// Simple static quiz bank (fallback if no remote source)
const QUIZ_BANK = [
  {
    id: 1,
    question: 'What does ROI stand for?',
    options: ['Return on Investment', 'Rate of Interest', 'Revenue on Income', 'Return on Income'],
    answer: 0,
    xp: 40,
  },
  {
    id: 2,
    question: 'Which instrument helps you save for long‑term goals?',
    options: ['Fixed Deposit', 'Recurring Deposit', 'Mutual Fund', 'All of the above'],
    answer: 3,
    xp: 50,
  },
  {
    id: 3,
    question: 'What is the ideal emergency fund size?',
    options: ['1 month salary', '3‑6 months expenses', '12 months salary', 'Never needed'],
    answer: 1,
    xp: 60,
  },
];

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);

  const current = QUIZ_BANK[index];

  const handleAnswer = () => {
    if (selected === null) return;
    const isCorrect = selected === current.answer;
    const earnedXp = isCorrect ? current.xp : 0;
    setScore(prev => prev + (isCorrect ? 1 : 0));
    setXp(prev => prev + earnedXp);
    setStreak(prev => (isCorrect ? prev + 1 : 0));
    // move to next after short delay
    setTimeout(() => {
      setSelected(null);
      if (index + 1 < QUIZ_BANK.length) setIndex(prev => prev + 1);
      else setIndex(0); // loop back for replay
    }, 800);
  };

  // Save progress to localStorage for safe fallback
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('quizProgress') || '{}');
    if (saved) {
      setIndex(saved.index || 0);
      setScore(saved.score || 0);
      setXp(saved.xp || 0);
      setStreak(saved.streak || 0);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      'quizProgress',
      JSON.stringify({ index, score, xp, streak })
    );
  }, [index, score, xp, streak]);

  return (
    <div className="max-w-2xl mx-auto space-y-6 p-4">
      <Card title="Financial Literacy Quiz" className="bg-hud-panel/70">
        <div className="flex justify-between mb-4 text-hud-muted">
          <span>Score: {score}/{QUIZ_BANK.length}</span>
          <span>XP: {xp}</span>
          <span>Streak: {streak}</span>
        </div>
        <ProgressBar percent={((index + 1) / QUIZ_BANK.length) * 100} color="bg-hud-cyan" />
        <h3 className="mt-4 text-xl font-display text-hud-text">{current.question}</h3>
        <ul className="mt-3 space-y-2">
          {current.options.map((opt, i) => (
            <li key={i}>
              <Button
                variant={selected === i ? (i === current.answer ? 'primary' : 'secondary') : 'secondary'}
                onClick={() => setSelected(i)}
                className={`w-full text-left ${selected !== null && i === current.answer ? 'bg-hud-violet' : ''}`}
              >
                {opt}
              </Button>
            </li>
          ))}
        </ul>
        {selected !== null && (
          <div className="mt-4 text-center">
            <Button onClick={handleAnswer} variant="primary">
              {selected === current.answer ? 'Correct! +' + current.xp + ' XP' : 'Incorrect'}
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
