const QUIZ_QUESTIONS = [
  // 1. Savings Target Setting (4 questions)
  {
    id: "q1",
    category: "Savings Target Setting",
    difficulty: "Easy",
    question: "You want to save ₹12,000 for a laptop in 6 months. What is your monthly savings target?",
    options: ["₹1,000 / month", "₹2,000 / month", "₹3,000 / month", "₹4,000 / month"],
    correctIndex: 1,
    explanation: "₹12,000 divided by 6 months equals a steady target of ₹2,000 every month."
  },
  {
    id: "q2",
    category: "Savings Target Setting",
    difficulty: "Easy",
    question: "What makes a savings goal easier to achieve than a vague wish to 'save more'?",
    options: ["Setting a fixed rupee target and deadline", "Waiting until month-end to check balance", "Ignoring small daily expenses", "Borrowing to meet the deadline"],
    correctIndex: 0,
    explanation: "A clear target amount and timeline turn an abstract wish into a measurable plan."
  },
  {
    id: "q3",
    category: "Savings Target Setting",
    difficulty: "Medium",
    question: "With a ₹15,000 goal in 10 weeks, how much should you set aside each week on average?",
    options: ["₹1,000 / week", "₹1,250 / week", "₹1,500 / week", "₹2,500 / week"],
    correctIndex: 2,
    explanation: "₹15,000 spread evenly across 10 weeks requires ₹1,500 per week."
  },
  {
    id: "q4",
    category: "Savings Target Setting",
    difficulty: "Hard",
    question: "If you already have ₹3,000 saved toward a ₹9,000 emergency fund and 4 months left, how much per month is needed?",
    options: ["₹1,000 / month", "₹1,500 / month", "₹2,250 / month", "₹3,000 / month"],
    correctIndex: 1,
    explanation: "Remaining target is ₹9,000 - ₹3,000 = ₹6,000; ₹6,000 / 4 months = ₹1,500 per month."
  },

  // 2. Progress Estimation (4 questions)
  {
    id: "q5",
    category: "Progress Estimation",
    difficulty: "Easy",
    question: "You saved ₹4,500 out of a ₹18,000 goal. What percentage of progress have you completed?",
    options: ["15%", "20%", "25%", "40%"],
    correctIndex: 2,
    explanation: "(₹4,500 / ₹18,000) * 100 = 25% of your savings goal completed."
  },
  {
    id: "q6",
    category: "Progress Estimation",
    difficulty: "Easy",
    question: "If you are halfway through your timeline (50% time elapsed) but only at 25% saved, what does progress estimation show?",
    options: ["You are ahead of schedule", "You are behind pace and need catch-up or timeline adjustment", "Your goal is already complete", "Interest will automatically double the balance"],
    correctIndex: 1,
    explanation: "Progress lagging behind time elapsed signals a pace gap that can be fixed early."
  },
  {
    id: "q7",
    category: "Progress Estimation",
    difficulty: "Medium",
    question: "At a steady pace of ₹600 per week, roughly how many weeks will it take to reach ₹7,200?",
    options: ["8 weeks", "10 weeks", "12 weeks", "16 weeks"],
    correctIndex: 2,
    explanation: "₹7,200 / ₹600 per week = 12 weeks to reach the target."
  },
  {
    id: "q8",
    category: "Progress Estimation",
    difficulty: "Hard",
    question: "A ₹20,000 goal has ₹8,000 saved after 4 of 10 months. What monthly pace is needed for the remaining 6 months?",
    options: ["₹1,500 / month", "₹2,000 / month", "₹2,500 / month", "₹3,333 / month"],
    correctIndex: 1,
    explanation: "₹12,000 remains over 6 months, so saving ₹2,000/month puts you back on target."
  },

  // 3. Practical Reminders & Habits (4 questions)
  {
    id: "q9",
    category: "Practical Reminders & Habits",
    difficulty: "Easy",
    question: "When is the most practical time to set a recurring savings reminder after receiving an allowance or stipend?",
    options: ["Right when funds arrive (pay-yourself-first)", "Only after all leisure spending is done", "Once a year", "Never—rely on memory alone"],
    correctIndex: 0,
    explanation: "Prompting savings right when money arrives protects your goal before discretionary spending."
  },
  {
    id: "q10",
    category: "Practical Reminders & Habits",
    difficulty: "Easy",
    question: "How do practical reminders help keep a savings plan realistic?",
    options: ["They nudge consistent check-ins and pace adjustments", "They guarantee zero monthly expenses", "They replace budgeting completely", "They hide account balances"],
    correctIndex: 0,
    explanation: "Gentle, timely reminders keep users aware of deposits, milestones, and upcoming due dates."
  },
  {
    id: "q11",
    category: "Practical Reminders & Habits",
    difficulty: "Medium",
    question: "If you miss two weekly savings reminders in a row, what is the most practical adjustment?",
    options: ["Abandon the goal permanently", "Lower the weekly nudge or split into smaller steps and resume", "Double debt to catch up", "Ignore future notifications"],
    correctIndex: 1,
    explanation: "Adjusting step size keeps momentum realistic instead of abandoning the goal after a slip."
  },
  {
    id: "q12",
    category: "Practical Reminders & Habits",
    difficulty: "Hard",
    question: "Which reminder strategy best prevents notification fatigue?",
    options: ["Sending dozens of alerts per hour", "Sending milestone, payday, and pace-check nudges at set intervals", "Disabling all alerts until the deadline", "Random alerts with no context"],
    correctIndex: 1,
    explanation: "Focused, actionable reminders at key moments prompt action without causing alert fatigue."
  },

  // 4. Needs vs Wants (4 questions)
  {
    id: "q13",
    category: "Needs vs Wants",
    difficulty: "Easy",
    question: "To stay on track for a savings goal, which expense is easiest to trim first?",
    options: ["Essential study or commute costs", "Unused subscriptions and impulse food delivery", "Required exam fees", "Basic groceries"],
    correctIndex: 1,
    explanation: "Trimming non-essential wants frees cash for savings without hurting core daily needs."
  },
  {
    id: "q14",
    category: "Needs vs Wants",
    difficulty: "Easy",
    question: "Redirecting ₹250 saved from skipping two impulse snacks per week adds how much in a 4-week month?",
    options: ["₹250", "₹500", "₹1,000", "₹2,500"],
    correctIndex: 2,
    explanation: "₹250/week * 4 weeks = ₹1,000 added directly toward your savings target."
  },
  {
    id: "q15",
    category: "Needs vs Wants",
    difficulty: "Medium",
    question: "Before buying a non-essential item on sale, how should a goal-focused saver decide?",
    options: ["Buy immediately because it is discounted", "Check how it affects target date and remaining savings pace", "Borrow to keep savings untouched", "Skip checking progress"],
    correctIndex: 1,
    explanation: "A discount still reduces cash if it delays your goal timeline or lowers your savings rate."
  },
  {
    id: "q16",
    category: "Needs vs Wants",
    difficulty: "Hard",
    question: "What is the 24-hour rule in practical goal saving?",
    options: ["Waiting 24 hours before non-essential purchases to curb impulse buying", "Saving only once every 24 hours", "Spending windfalls within 24 hours", "Checking interest rates every 24 hours"],
    correctIndex: 0,
    explanation: "A 24-hour pause reduces emotional impulse buys and keeps money aligned with your goal."
  },

  // 5. Budgeting (4 questions)
  {
    id: "q17",
    category: "Budgeting",
    difficulty: "Easy",
    question: "On a ₹10,000 monthly allowance, allocating 20% to savings sets aside how much each month?",
    options: ["₹1,000", "₹2,000", "₹3,000", "₹5,000"],
    correctIndex: 1,
    explanation: "20% of ₹10,000 = ₹2,000 dedicated each month to savings and goals."
  },
  {
    id: "q18",
    category: "Budgeting",
    difficulty: "Easy",
    question: "Why separate goal savings from daily spending money?",
    options: ["Prevents accidental spending of goal funds", "Eliminates all bank fees", "Increases monthly bills", "Avoids tracking progress"],
    correctIndex: 0,
    explanation: "Separating goal funds makes progress visible and reduces accidental overspending."
  },
  {
    id: "q19",
    category: "Budgeting",
    difficulty: "Medium",
    question: "If variable expenses rise by ₹800 this month, how can you protect your savings goal?",
    options: ["Cut discretionary wants by ₹800 or extend timeline slightly", "Withdraw all past savings", "Ignore the budget deficit", "Stop tracking expenses"],
    correctIndex: 0,
    explanation: "Balancing a budget variance with small spending cuts or a realistic pace shift keeps goals intact."
  },
  {
    id: "q20",
    category: "Budgeting",
    difficulty: "Hard",
    question: "How does a windfall (such as a gift or cashback) help a savings goal assistant plan?",
    options: ["Accelerates target completion or lowers required monthly deposits", "Forces higher monthly expenses", "Resets progress to zero", "Has no effect on timeline"],
    correctIndex: 0,
    explanation: "Extra lump sums boost completed progress immediately and shorten time to target."
  },

  // 6. Interest & Growth (3 questions)
  {
    id: "q21",
    category: "Interest & Growth",
    difficulty: "Easy",
    question: "How does earning interest on savings help a medium-term goal?",
    options: ["Adds modest extra growth on top of your contributions", "Reduces your principal balance", "Makes monthly deposits unnecessary", "Fixes inflation at zero"],
    correctIndex: 0,
    explanation: "Interest earned on saved balances adds extra growth alongside regular contributions."
  },
  {
    id: "q22",
    category: "Interest & Growth",
    difficulty: "Medium",
    question: "Why should a short-term savings goal (needed within 3-6 months) prioritize safety and liquidity?",
    options: ["Money must be ready on time without sharp value swings", "Short-term goals always pay 50% interest", "Liquidity prevents saving", "Long-term locks are required"],
    correctIndex: 0,
    explanation: "Near-term goals need accessible, low-volatility funds so cash is available when needed."
  },
  {
    id: "q23",
    category: "Interest & Growth",
    difficulty: "Hard",
    question: "When estimating a multi-month target amount, why check price changes over time?",
    options: ["Rising prices can increase the target cost of goods", "Prices always drop by half", "Target amounts never change", "Interest is always negative"],
    correctIndex: 0,
    explanation: "Checking realistic target costs ensures your estimated goal matches what the item actually costs."
  },

  // 7. Emergency Buffer (4 questions)
  {
    id: "q24",
    category: "Emergency Buffer",
    difficulty: "Easy",
    question: "Why is a starter emergency goal helpful before big discretionary goals?",
    options: ["Covers unexpected costs without derailing plans or borrowing", "Replaces all insurance and income", "Is only for retired adults", "Requires ₹10 lakh to start"],
    correctIndex: 0,
    explanation: "A starter buffer absorbs surprises so sudden expenses do not wipe out your progress."
  },
  {
    id: "q25",
    category: "Emergency Buffer",
    difficulty: "Easy",
    question: "What is a smart first milestone for a student starting an emergency fund?",
    options: ["A small achievable starter buffer like ₹2,000-₹5,000", "Waiting years before saving ₹100", "Borrowing to create a buffer", "Skipping milestones"],
    correctIndex: 0,
    explanation: "Starting with a realistic mini-milestone builds confidence and consistency."
  },
  {
    id: "q26",
    category: "Emergency Buffer",
    difficulty: "Medium",
    question: "If you dip into your emergency buffer for a genuine urgent repair, what should the next step be?",
    options: ["Set a replenishment reminder and rebuild steadily", "Never save again", "Treat it as free money", "Hide the withdrawal"],
    correctIndex: 0,
    explanation: "Rebuilding after an urgent use with a clear reminder restores your safety cushion."
  },
  {
    id: "q27",
    category: "Emergency Buffer",
    difficulty: "Hard",
    question: "Which situation best fits using a savings buffer rather than a separate goal fund?",
    options: ["An urgent medical or travel expense", "Buying a concert ticket for fun", "Upgrading a phone just because a new model launched", "Paying for a planned vacation a year early"],
    correctIndex: 0,
    explanation: "Emergency buffers are meant for genuine unexpected needs, not routine wants."
  },

  // 8. Digital Safety (3 questions)
  {
    id: "q28",
    category: "Digital Safety",
    difficulty: "Easy",
    question: "When transferring money into your savings account via UPI, when do you enter your UPI PIN?",
    options: ["Never—receiving money requires no PIN", "Only to authorize sending/transferring funds you initiated", "Whenever someone calls claiming to be bank support", "To view a QR code"],
    correctIndex: 1,
    explanation: "Your UPI PIN authorizes outgoing transfers—never enter it just to receive money."
  },
  {
    id: "q29",
    category: "Digital Safety",
    difficulty: "Medium",
    question: "A message promises 'instant double savings' if you share your OTP or PIN. What should you do?",
    options: ["Share the OTP immediately", "Ignore, block, and never share OTPs or PINs", "Send a small test deposit first", "Forward the link to friends"],
    correctIndex: 1,
    explanation: "Never share OTPs or PINs—guaranteed 'double money' offers are classic fraud traps."
  },
  {
    id: "q30",
    category: "Digital Safety",
    difficulty: "Medium",
    question: "What is India's national cyber financial fraud helpline number if unauthorized money leaves your account?",
    options: ["100", "1930", "108", "1122"],
    correctIndex: 1,
    explanation: "Calling 1930 promptly helps report cyber financial fraud and freeze transfers quickly."
  }
];

const QUIZ_CATEGORIES = [
  "All",
  "Savings Target Setting",
  "Progress Estimation",
  "Practical Reminders & Habits",
  "Needs vs Wants",
  "Budgeting",
  "Interest & Growth",
  "Emergency Buffer",
  "Digital Safety"
];

module.exports = {
  QUIZ_QUESTIONS,
  QUIZ_CATEGORIES
};
