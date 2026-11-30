import React, { useEffect, useState } from "react";
import { httpsCallable } from "firebase/functions";
import { functions } from "../services/firebase";
import { CheckCircle2, XCircle, Clock, Sparkles, RotateCcw, Filter } from "lucide-react";

const CATEGORIES = [
  "All",
  "Financial Literacy",
  "Budgeting",
  "Savings",
  "Banking",
  "Interest Rates",
  "Loans",
  "Investment Awareness",
  "Digital Payment Safety"
];
const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"];

export default function Quiz() {
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [attemptId, setAttemptId] = useState(() => `${Date.now()}`);
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(180);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const loadQuestions = async () => {
    setLoading(true);
    setResult(null);
    setSelectedAnswers({});
    setCurrentIndex(0);
    setAttemptId(`${Date.now()}`);
    setSecondsLeft(180);
    try {
      const getQuizQuestions = httpsCallable(functions, "getQuizQuestions");
      const res = await getQuizQuestions({ category, difficulty });
      setQuestions(res.data.questions.slice(0, 10));
    } catch (err) {
      console.error("Failed to fetch quiz:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, [category, difficulty]);

  useEffect(() => {
    if (!timerEnabled || result || loading || questions.length === 0) return;
    if (secondsLeft <= 0) {
      handleSubmit();
      return;
    }
    const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [timerEnabled, secondsLeft, result, loading, questions.length]);

  const handleSelect = (questionId, optionIndex) => {
    if (result) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = async () => {
    if (submitting || questions.length === 0) return;
    setSubmitting(true);
    try {
      const payload = questions.map((q) => ({
        questionId: q.id,
        selectedIndex: selectedAnswers[q.id] ?? -1
      }));
      const submitQuiz = httpsCallable(functions, "submitQuiz");
      const res = await submitQuiz({ attemptId, answers: payload });
      setResult(res.data);
    } catch (err) {
      console.error("Quiz submission failed:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const currentQ = questions[currentIndex];
  const answeredCount = Object.keys(selectedAnswers).length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-50">Financial Literacy Quiz</h1>
          <p className="text-sm text-slate-400">Earn 20 XP per quiz + 5 XP for every correct answer.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-[#17233B] border border-slate-800 rounded-xl px-3 py-2">
            <Filter className="w-4 h-4 text-cyan-400" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-transparent text-sm text-slate-100 focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c} className="bg-[#111A2E]">{c}</option>
              ))}
            </select>
          </div>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="bg-[#17233B] border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none"
          >
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d} className="bg-[#111A2E]">{d}</option>
            ))}
          </select>

          <button
            onClick={() => setTimerEnabled((t) => !t)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm border transition ${
              timerEnabled
                ? "bg-amber-500/15 border-amber-500/40 text-amber-300"
                : "bg-[#17233B] border-slate-800 text-slate-400"
            }`}
          >
            <Clock className="w-4 h-4" />
            {timerEnabled ? `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}` : "Timer Off"}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="bg-[#17233B] rounded-2xl p-10 text-center text-slate-400">Loading questions...</div>
      ) : result ? (
        <div className="space-y-6">
          <div className="bg-[#17233B] border border-violet-500/40 rounded-2xl p-6 text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 text-emerald-400 text-sm font-semibold">
              <Sparkles className="w-4 h-4" /> +{result.xpAwarded} XP Earned!
            </div>
            <h2 className="text-3xl font-bold text-slate-50">
              You scored {result.correctCount} / {result.totalQuestions} ({result.scorePercent}%)
            </h2>
            <p className="text-sm text-slate-400">
              Total XP: <span className="text-cyan-400 font-semibold">{result.totalXP} XP</span> • Level {result.level} ({result.levelTitle})
            </p>
            <button
              onClick={loadQuestions}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold transition"
            >
              <RotateCcw className="w-4 h-4" /> Take Another Quiz
            </button>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-50">Answer Explanations</h3>
            {result.results.map((r, idx) => (
              <div key={r.questionId} className="bg-[#17233B] border border-slate-800 rounded-2xl p-5 space-y-2">
                <div className="flex items-start gap-2.5">
                  {r.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <p className="font-semibold text-slate-100">
                    {idx + 1}. {r.question}
                  </p>
                </div>
                <p className="text-sm text-slate-400 pl-7">{r.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      ) : currentQ ? (
        <div className="bg-[#17233B] border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>
              Question {currentIndex + 1} of {questions.length} • <span className="text-cyan-400">{currentQ.category}</span> ({currentQ.difficulty})
            </span>
            <span>{answeredCount} answered</span>
          </div>

          <div className="w-full h-2 bg-[#0B1020] rounded-full overflow-hidden">
            <div
              className="h-full bg-violet-500 transition-all"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>

          <h2 className="text-xl font-semibold text-slate-50">{currentQ.question}</h2>

          <div className="space-y-3">
            {currentQ.options.map((opt, idx) => {
              const selected = selectedAnswers[currentQ.id] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(currentQ.id, idx)}
                  className={`w-full text-left p-4 rounded-xl border transition ${
                    selected
                      ? "bg-violet-600/20 border-violet-500 text-slate-50"
                      : "bg-[#111A2E] border-slate-800 text-slate-300 hover:border-slate-600"
                  }`}
                >
                  <span className="font-bold mr-3 text-cyan-400">{String.fromCharCode(65 + idx)}.</span>
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => i - 1)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 disabled:opacity-40"
            >
              Previous
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                onClick={() => setCurrentIndex((i) => i + 1)}
                className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold"
              >
                Next Question
              </button>
            ) : (
              <button
                disabled={submitting || answeredCount === 0}
                onClick={handleSubmit}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold disabled:opacity-50"
              >
                {submitting ? "Grading..." : "Submit Quiz"}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-[#17233B] rounded-2xl p-8 text-center text-slate-400">
          No questions match this filter. Try selecting "All".
        </div>
      )}
    </div>
  );
}
