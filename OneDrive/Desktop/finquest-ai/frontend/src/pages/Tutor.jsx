import React, { useEffect, useRef, useState } from 'react';
import { askGeminiTutor } from '../services/api';

const SUGGESTED_PROMPTS = [
  'Budget ₹10,000/month as a student',
  'Save ₹30,000 for a laptop',
  'Explain SIPs simply',
  '50-30-20 rule in ₹',
];

const INITIAL_ASSISTANT_MESSAGE = {
  id: 'welcome-msg',
  role: 'assistant',
  source: 'mentor',
  timestamp: 'NOW',
  content: [
    'Welcome to the **FinQuest AI Command Tutor**! Ask me anything about student budgeting, UPI safety, savings quests, or starting your first SIP in **₹**.',
    '- **Try a quick quest chip** below or type your own ₹ scenario.',
    '- I break down jargon into simple, actionable steps for Indian students and young earners.',
  ].join('\n'),
};

function getTimeLabel() {
  return new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Local deterministic mentor fallback used when the Cloud Function endpoint is offline.
 */
function buildLocalTutorFallback(prompt = '') {
  const q = prompt.toLowerCase();

  if (/(50[\s-]*30[\s-]*20|budget|10,?000|10k|allowance|stipend|hostel)/.test(q)) {
    return [
      'Here is a practical **₹10,000/month Student 50-30-20 Battle Plan**:',
      '- **₹5,000 (50% Needs):** Hostel/PG rent share, mess/tiffin, metro or bus pass, and mobile recharge.',
      '- **₹3,000 (30% Wants):** Canteen chai, weekend outings, and OTT—keep this in one UPI account with a **₹150/day** soft cap.',
      '- **₹2,000 (20% Vault & Future):** Auto-transfer ₹2,000 on Day 1 toward your **Laptop Goal** or Emergency Buffer.',
      '- **Quest Tip:** Paying your savings vault first prevents end-of-month UPI surprises.',
    ].join('\n');
  }

  if (/(laptop|30,?000|30k|save|saving|goal|emergency|vault)/.test(q)) {
    return [
      'Here is your **₹30,000 Laptop Savings Quest** blueprint:',
      '- **6-Month Sprint:** Stash **₹5,000/month** (~₹165/day) to unlock the laptop in 6 months.',
      '- **12-Month Track:** Save **₹2,500/month** from internship stipends, freelance gigs, or trimmed food deliveries.',
      '- **Separate Vault Rule:** Move goal cash out of your main UPI spending account into a dedicated zero-balance account or liquid fund.',
      '- **Quest Tip:** Protect a **₹3,000–₹5,000** emergency shield separately so sudden college expenses never raid your laptop fund.',
    ].join('\n');
  }

  if (/(sip|invest|mutual|compound|ppf|nifty|stock)/.test(q)) {
    return [
      'Here is **SIPs & Compounding Explained Simply**:',
      '- **What is a SIP?** A Systematic Investment Plan auto-invests a fixed amount—starting at **₹500/month**—into a mutual fund every month.',
      '- **Student Time Advantage:** Starting at **age 20 instead of 28** lets compounding work longer, often beating larger deposits started late.',
      '- **Smart Order:** Build a **₹5,000+ emergency buffer** first, use **PPF** for guaranteed long-term safety, and explore a low-cost **Nifty 50 Index Fund SIP** for 5+ year goals.',
      '- **Quest Tip:** Keep money needed within the next **12 months** in savings, not equity.',
    ].join('\n');
  }

  if (/(upi|scam|credit|cibil|loan|debt|bnpl)/.test(q)) {
    return [
      'Stay sharp with these **UPI & Credit Shield Rules**:',
      '- **UPI PIN Rule:** You **NEVER** enter your UPI PIN to receive money or claim a refund—entering your PIN always sends money out.',
      '- **CIBIL Discipline:** If using a student or FD-backed credit card (e.g., **₹15,000** limit), stay under **30%** (**₹4,500**) utilization and pay the **Total Amount Due** every month.',
      '- **Skip Instant Loan Apps:** BNPL late fees and short-term credit apps drain student cashflow—set a daily UPI cap like **₹2,000** in your banking app.',
    ].join('\n');
  }

  return [
    'Here is a quick **FinQuest INR Action Checklist** for your question:',
    '- **Pay Yourself First:** Lock **15%–20%** of your monthly allowance or stipend into a separate goal vault on Day 1.',
    '- **Track Micro-UPI Spends:** Small ₹40–₹150 taps easily add up to **₹2,000+/month** without noticing.',
    '- **Use 50-30-20 in ₹:** Split money into **50% Essentials**, **30% Lifestyle**, and **20% Savings/SIPs**.',
    '- **Next Step:** Tap one of the quick chips below for a tailored breakdown on **₹10,000 budgets**, **₹30,000 laptop savings**, or **SIPs**.',
  ].join('\n');
}

function renderInlineBold(text) {
  const segments = String(text).split(/(\*\*[^*]+\*\*)/g);
  return segments.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-hud-cyan-bright">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedMessage({ content }) {
  const lines = String(content || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="space-y-2 text-sm leading-relaxed text-hud-text">
      {lines.map((line, idx) => {
        const isBullet = /^([-*•]|\d+\.)\s+/.test(line);
        if (isBullet) {
          const cleaned = line.replace(/^([-*•]|\d+\.)\s+/, '');
          return (
            <div key={idx} className="flex items-start gap-2.5 pl-0.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hud-cyan-bright shadow-[0_0_8px_rgba(34,211,238,0.8)]"
              />
              <p className="flex-1 text-hud-text/95">{renderInlineBold(cleaned)}</p>
            </div>
          );
        }
        return <p key={idx}>{renderInlineBold(line)}</p>;
      })}
    </div>
  );
}

/**
 * FinQuest AI Tutor cyber-HUD conversational mentoring page.
 */
export default function Tutor({ playerContext = { level: 2, monthlyBudget: 10000 } }) {
  const [messages, setMessages] = useState([INITIAL_ASSISTANT_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [linkStatus, setLinkStatus] = useState('GEMINI LINK // READY');
  const endOfFeedRef = useRef(null);

  useEffect(() => {
    endOfFeedRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendPrompt = async (rawText) => {
    const promptText = String(rawText || '').trim();
    if (!promptText || isTyping) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      timestamp: getTimeLabel(),
      content: promptText,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsTyping(true);

    let replyText = '';
    let replySource = 'fallback';

    try {
      const apiHistory = nextHistory.slice(-6).map((m) => ({
        role: m.role,
        content: m.content,
      }));
      const res = await askGeminiTutor({
        prompt: promptText,
        history: apiHistory,
        context: playerContext,
      });

      const candidate = res?.reply || res?.answer || res?.text || '';
      if (typeof candidate === 'string' && candidate.trim()) {
        replyText = candidate.trim();
        replySource = res?.source === 'gemini' ? 'gemini' : 'fallback';
        setLinkStatus(
          replySource === 'gemini' ? 'GEMINI LIVE // CONNECTED' : 'TUTOR FALLBACK // ACTIVE'
        );
      } else {
        throw new Error('Empty response');
      }
    } catch {
      replyText = buildLocalTutorFallback(promptText);
      replySource = 'local';
      setLinkStatus('LOCAL MENTOR // OFFLINE MODE');
    } finally {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          source: replySource,
          timestamp: getTimeLabel(),
          content: replyText,
        },
      ]);
      setIsTyping(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendPrompt(input);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      sendPrompt(input);
    }
  };

  const handleResetChat = () => {
    setMessages([INITIAL_ASSISTANT_MESSAGE]);
    setLinkStatus('GEMINI LINK // READY');
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-5rem)] max-w-5xl flex-col gap-4 px-4 py-5 text-hud-text sm:px-6">
      {/* Tactical Header & Telemetry Status */}
      <header className="hud-glass flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-hud-violet/30 px-5 py-4">
        <div className="flex items-center gap-3.5">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-hud-cyan/45 bg-gradient-to-br from-hud-violet/30 to-hud-cyan/20 text-hud-cyan-bright shadow-hud-cyan">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 3v3" strokeLinecap="round" />
              <rect x="4" y="7" width="16" height="12" rx="3" />
              <path d="M9 12h.01M15 12h.01" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M9 15.5c1 .7 2 .9 3 .9s2-.2 3-.9" strokeLinecap="round" />
            </svg>
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-hud-panel bg-hud-emerald" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-lg font-bold tracking-tight text-hud-text sm:text-xl">
                FinQuest AI Tutor
              </h1>
              <span className="font-mono inline-flex items-center gap-1.5 rounded-full border border-hud-cyan/35 bg-hud-cyan/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-hud-cyan-bright">
                <span className="h-1.5 w-1.5 rounded-full bg-hud-cyan-bright animate-hud-pulse" />
                {linkStatus}
              </span>
            </div>
            <p className="text-xs text-hud-muted">
              INR (₹) Financial Co-Pilot • Budgeting, Laptop Vaults, UPI & Starter SIPs
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleResetChat}
          className="rounded-xl border border-hud-violet/30 bg-hud-panel/80 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-hud-muted transition hover:border-hud-cyan/50 hover:text-hud-text"
        >
          Reset Feed
        </button>
      </header>

      {/* Suggested Prompt Chips */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono mr-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-hud-muted">
          QUICK QUESTS:
        </span>
        {SUGGESTED_PROMPTS.map((chip) => (
          <button
            key={chip}
            type="button"
            disabled={isTyping}
            onClick={() => sendPrompt(chip)}
            className="rounded-full border border-hud-violet/35 bg-hud-panel/85 px-3.5 py-1.5 text-xs font-medium text-hud-text transition hover:-translate-y-0.5 hover:border-hud-cyan/60 hover:bg-hud-cyan/15 hover:text-hud-cyan-bright disabled:opacity-50"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Chat Message Feed */}
      <section
        aria-label="Tutor conversation"
        className="hud-glass relative flex-1 space-y-4 overflow-y-auto rounded-2xl border border-hud-violet/25 p-4 sm:p-6"
      >
        {messages.map((msg) => {
          const isUser = msg.role === 'user';

          if (isUser) {
            return (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-br-sm border border-hud-violet/50 bg-gradient-to-br from-hud-violet/35 to-hud-cyan/20 px-4 py-3 shadow-hud-violet sm:max-w-[75%]">
                  <div className="mb-1 flex items-center justify-end gap-2 font-mono text-[10px] uppercase tracking-wider text-hud-violet-bright">
                    <span>YOU</span>
                    <span className="text-hud-muted">{msg.timestamp}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-hud-text">{msg.content}</p>
                </div>
              </div>
            );
          }

          return (
            <div key={msg.id} className="flex justify-start">
              <div className="hud-card max-w-[92%] rounded-2xl rounded-bl-sm px-4 py-3.5 sm:max-w-[82%]">
                <div className="mb-2 flex items-center justify-between gap-3 border-b border-white/5 pb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-hud-cyan-bright shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-hud-cyan-bright">
                      FINQUEST AI
                    </span>
                    <span className="font-mono rounded bg-hud-violet/20 px-1.5 py-0.5 text-[9px] font-semibold uppercase text-hud-violet-bright">
                      {msg.source === 'gemini' ? 'GEMINI' : 'MENTOR'}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-hud-muted">{msg.timestamp}</span>
                </div>

                <FormattedMessage content={msg.content} />
              </div>
            </div>
          );
        })}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start" role="status" aria-live="polite">
            <div className="hud-card inline-flex items-center gap-3 rounded-2xl rounded-bl-sm px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-hud-cyan-bright animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="h-2 w-2 rounded-full bg-hud-violet-bright animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="h-2 w-2 rounded-full bg-hud-cyan-bright animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
              <span className="font-mono text-xs text-hud-muted">
                FinQuest AI is computing strategy...
              </span>
            </div>
          </div>
        )}

        <div ref={endOfFeedRef} />
      </section>

      {/* Command Input Form */}
      <form
        onSubmit={handleSubmit}
        className="hud-glass flex items-end gap-3 rounded-2xl border border-hud-violet/35 p-3"
      >
        <div className="flex-1">
          <label htmlFor="tutor-input" className="sr-only">
            Ask FinQuest AI Tutor a financial question
          </label>
          <textarea
            id="tutor-input"
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about ₹10,000 budgeting, laptop savings, UPI safety, or SIPs..."
            className="max-h-32 w-full resize-none bg-transparent px-2 py-1.5 text-sm text-hud-text placeholder:text-hud-muted/70 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={!input.trim() || isTyping}
          className="hud-btn-primary inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold uppercase tracking-wider disabled:cursor-not-allowed disabled:opacity-45 sm:px-5 sm:text-sm"
        >
          <span>Send</span>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </form>
    </div>
  );
}
