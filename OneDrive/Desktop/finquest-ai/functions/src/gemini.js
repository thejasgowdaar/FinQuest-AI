'use strict';

let onRequest = null;
let onCall = null;
let defineSecret = null;

try {
  ({ onRequest, onCall } = require('firebase-functions/v2/https'));
  ({ defineSecret } = require('firebase-functions/params'));
} catch {
  // Allows local/unit usage even before firebase-functions is installed.
}

const GEMINI_API_KEY_SECRET = defineSecret ? defineSecret('GEMINI_API_KEY') : null;
const GEMINI_MODEL = 'gemini-4-hydrogen';
const GEMINI_INTERACTIONS_URL = 'https://generativelanguage.googleapis.com/v1/interactions';

const FINQUEST_SYSTEM_PROMPT = `You are FinQuest AI Tutor, a friendly, practical financial literacy mentor built for Indian college students and young earners.
Guidelines:
- Always use Indian Rupees (₹) and Indian financial context (UPI, SIPs, index mutual funds, PPF, emergency funds, 50-30-20 budgeting, hostel/PG & stipend life, CIBIL score).
- Keep advice encouraging, actionable, and concise using clear bullet points and **bold** key numbers.
- Avoid US-centric terms like 401(k), Roth IRA, or USD ($) unless explicitly asked to compare.
- Include one small next-step "Quest Tip" at the end when helpful.`;

/**
 * Deterministic keyword-based mentor response used whenever GEMINI_API_KEY is missing
 * or the upstream Gemini API call fails during a hackathon demo.
 */
function buildDeterministicTutorReply(prompt = '', context = {}) {
  const q = String(prompt).toLowerCase();

  if (/(50[\s-]*30[\s-]*20|budget|10,?000|10k|allowance|stipend|hostel|mess|expense)/.test(q)) {
    return [
      'Here is a practical **₹10,000/month Student 50-30-20 Battle Plan**:',
      '- **₹5,000 (50% Needs):** Hostel/PG rent share, mess/tiffin, metro/bus pass, mobile recharge, and course essentials.',
      '- **₹3,000 (30% Wants):** Weekend outings, canteen chai, OTT/music, and guilt-free treats—keep this in a dedicated UPI wallet so you never overspend.',
      '- **₹2,000 (20% Vault & Future):** Auto-move ₹2,000 on Day 1 into your **Laptop Goal** or Emergency Buffer before spending a single rupee.',
      '- **Quest Tip:** Set a daily soft UPI cap of **₹150–₹200** for variable spends to avoid end-of-month panic.',
    ].join('\n');
  }

  if (/(laptop|30,?000|30k|save|saving|goal|emergency|fund|vault)/.test(q)) {
    return [
      'Let’s break down your **₹30,000 Laptop Savings Quest** into clear milestones:',
      '- **6-Month Sprint:** Stash **₹5,000/month** (or ~₹165/day) to hit ₹30,000 in 6 months.',
      '- **12-Month Steady Track:** Save **₹2,500/month** from internship stipends, freelance gigs, or trimmed food-delivery spends.',
      '- **Separate Your Vault:** Park goal cash in a separate zero-balance savings account or liquid mutual fund—never leave it in your daily UPI account.',
      '- **Emergency Shield First:** Keep at least **₹3,000–₹5,000** untouched for sudden medical, exam, or travel emergencies.',
      '- **Quest Tip:** Log every **₹500** milestone inside FinQuest Savings to unlock streak XP.',
    ].join('\n');
  }

  if (/(sip|invest|mutual|compound|ppf|nifty|stock|return)/.test(q)) {
    return [
      'Here is **SIPs & Compounding Explained Simply**:',
      '- **What is a SIP?** A Systematic Investment Plan lets you auto-invest a fixed amount—starting at just **₹500/month**—into a mutual fund every month.',
      '- **Why students win:** Starting at age **20 instead of 28** gives your money 8 extra years to compound, which matters more than investing huge amounts later.',
      '- **Starter Stack in India:** Build a **₹5,000–₹10,000 emergency buffer** first, consider **PPF** for safe long-term tax-free returns, and learn with a low-cost **Nifty 50 Index Fund SIP** for 5+ year goals.',
      '- **Quest Tip:** Never invest money you need within the next **12 months** (like next semester’s fees) in equity funds.',
    ].join('\n');
  }

  if (/(upi|scam|fraud|credit|card|cibil|loan|debt|emi|bnpl)/.test(q)) {
    return [
      'Smart move checking **UPI & Credit Safety**—here are the golden rules:',
      '- **UPI Rule #1:** You **NEVER** enter your UPI PIN to *receive* money or a refund—a PIN always approves money leaving your account.',
      '- **Avoid BNPL / Instant Loan Traps:** Zero-cost EMIs and instant app loans carry steep late fees and hurt your **CIBIL score** fast.',
      '- **Credit Card Discipline:** If you use a student/FD-backed credit card (e.g., **₹15,000** limit), keep usage under **30%** (**₹4,500**) and always pay the **Total Amount Due** (never just Minimum Due).',
      '- **Quest Tip:** Enable transaction alerts and a daily UPI limit (e.g., **₹2,000**) in your banking app today.',
    ].join('\n');
  }

  const levelTag = context?.level ? ` at **Level ${context.level}**` : '';
  return [
    `Welcome to your FinQuest AI Briefing${levelTag}! Here are 4 high-impact INR habits for Indian students:`,
    '- **Pay Yourself First:** Move **15%–20%** of any allowance or stipend into a separate savings vault on Day 1.',
    '- **Tame Invisible UPI Leaks:** Track small ₹30–₹150 UPI taps—they silently eat **₹2,000+/month** if unchecked.',
    '- **Use the 50-30-20 Split:** Keep **50%** for essentials, **30%** for lifestyle, and **20%** for goals like a **₹30,000 laptop** or emergency buffer.',
    '- **Start Small with SIPs:** Once your emergency buffer is ready, even a **₹500/month** index SIP builds lifelong compounding momentum.',
    '- **Ask Next:** Try asking about a **₹10,000 monthly budget**, **saving ₹30,000**, or **how SIPs work**!',
  ].join('\n');
}

function getGeminiApiKey() {
  if (GEMINI_API_KEY_SECRET) {
    try {
      const secretVal = GEMINI_API_KEY_SECRET.value();
      if (secretVal && String(secretVal).trim()) {
        return String(secretVal).trim();
      }
    } catch {
      // `.value()` throws outside Cloud Functions runtime; fall through to env.
    }
  }
  return process.env.GEMINI_API_KEY ? String(process.env.GEMINI_API_KEY).trim() : '';
}

function formatTutorInput(prompt, history = [], context = {}) {
  const recentTurns = Array.isArray(history)
    ? history
        .slice(-6)
        .filter((msg) => msg && typeof msg.content === 'string' && msg.content.trim())
        .map((msg) => `${msg.role === 'assistant' || msg.role === 'model' ? 'Tutor' : 'Student'}: ${msg.content.trim()}`)
    : [];

  const contextNotes = [];
  if (context?.level) contextNotes.push(`Player Level: ${context.level}`);
  if (context?.monthlyBudget) contextNotes.push(`Monthly Budget: ₹${context.monthlyBudget}`);
  if (context?.savingsGoal) contextNotes.push(`Active Goal: ${context.savingsGoal}`);

  const sections = [];
  if (contextNotes.length > 0) {
    sections.push(`Student Context: ${contextNotes.join(' | ')}`);
  }
  if (recentTurns.length > 0) {
    sections.push(`Recent Conversation:\n${recentTurns.join('\n')}`);
  }
  sections.push(`Current Question: ${prompt}`);

  return sections.join('\n\n');
}

function extractInteractionText(interaction) {
  if (!interaction) return '';
  if (typeof interaction.output_text === 'string' && interaction.output_text.trim()) {
    return interaction.output_text.trim();
  }
  if (Array.isArray(interaction.outputs)) {
    const parts = interaction.outputs
      .map((item) => item?.text || item?.content || '')
      .filter((txt) => typeof txt === 'string' && txt.trim());
    if (parts.length > 0) return parts.join('\n').trim();
  }
  return '';
}

async function callGeminiInteractions({ apiKey, input }) {
  const payload = {
    model: GEMINI_MODEL,
    system_instruction: FINQUEST_SYSTEM_PROMPT,
    input,
    generation_config: {
      temperature: 0.45,
      max_output_tokens: 650,
    },
  };

  // Prefer official @google/genai SDK when installed in functions/package.json.
  try {
    const { GoogleGenAI } = require('@google/genai');
    const client = new GoogleGenAI({ apiKey });
    const interaction = await client.interactions.create(payload);
    const text = extractInteractionText(interaction);
    if (text) return text;
  } catch (sdkErr) {
    // If @google/genai isn't installed, fall through to REST; if SDK failed at runtime, rethrow.
    if (sdkErr?.code !== 'MODULE_NOT_FOUND') {
      throw sdkErr;
    }
  }

  // REST fallback using Node 18+ global fetch against Interactions v1 API.
  const response = await fetch(GEMINI_INTERACTIONS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Gemini API HTTP ${response.status}`);
  }

  const data = await response.json();
  const text = extractInteractionText(data);
  if (!text) {
    throw new Error('Empty Gemini response');
  }
  return text;
}

/**
 * Core tutor logic shared across HTTP, Callable, and direct invocations.
 */
async function generateTutorResponse({ prompt, history = [], context = {} } = {}) {
  const cleanPrompt = typeof prompt === 'string' ? prompt.trim() : '';
  if (!cleanPrompt) {
    const err = new Error('A non-empty prompt is required.');
    err.status = 400;
    throw err;
  }

  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    const reply = buildDeterministicTutorReply(cleanPrompt, context);
    return {
      ok: true,
      reply,
      answer: reply,
      source: 'fallback',
      model: 'finquest-deterministic-v1',
    };
  }

  try {
    const formattedInput = formatTutorInput(cleanPrompt, history, context);
    const reply = await callGeminiInteractions({ apiKey, input: formattedInput });
    return {
      ok: true,
      reply,
      answer: reply,
      source: 'gemini',
      model: GEMINI_MODEL,
    };
  } catch (err) {
    console.warn('[FinQuest Tutor] Gemini API unavailable, serving deterministic fallback:', err?.message || err);
    const reply = buildDeterministicTutorReply(cleanPrompt, context);
    return {
      ok: true,
      reply,
      answer: reply,
      source: 'fallback',
      model: 'finquest-deterministic-v1',
    };
  }
}

/**
 * Raw Express / Firebase HTTP request handler.
 */
async function httpTutorHandler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(204).send('');
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed. Use POST.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const result = await generateTutorResponse({
      prompt: body.prompt || body.question || body.message,
      history: body.history,
      context: body.context,
    });
    return res.status(200).json(result);
  } catch (err) {
    const status = err?.status || 400;
    return res.status(status).json({
      ok: false,
      error: err?.message || 'Unable to process tutor request.',
    });
  }
}

const functionOptions = GEMINI_API_KEY_SECRET
  ? { cors: true, secrets: [GEMINI_API_KEY_SECRET] }
  : { cors: true };

const askGeminiTutor = onRequest
  ? onRequest(functionOptions, httpTutorHandler)
  : httpTutorHandler;

const askGeminiTutorCallable = onCall
  ? onCall(functionOptions, async (request) => {
      const data = request?.data || {};
      return generateTutorResponse({
        prompt: data.prompt || data.question || data.message,
        history: data.history,
        context: data.context,
      });
    })
  : async (data = {}) =>
      generateTutorResponse({
        prompt: data.prompt || data.question || data.message,
        history: data.history,
        context: data.context,
      });

module.exports = {
  askGeminiTutor,
  askGeminiTutorCallable,
  httpTutorHandler,
  generateTutorResponse,
  buildDeterministicTutorReply,
  GEMINI_API_KEY_SECRET,
};
