FinQuest AI — Gamified Savings Goal Assistant & Financial Literacy Platform

FinQuest AI is a full-stack, gamified financial literacy and personal savings web application built on React, Cloud Firestore, Firebase Authentication, Firebase Cloud Functions v2, and Firebase Hosting. Designed around the Savings Goal Assistant problem statement, it empowers students and first-time savers to set clear savings targets, estimate goal completion pace, receive practical check-in reminders, practice with interactive financial simulators, and earn XP, levels, badges, and leaderboard ranks through server-graded quizzes.

Team & Four-Member Architecture Breakdown

FinQuest AI was architected and built collaboratively across four distinct engineering modules:

Member 1 — Authentication, Core Infrastructure & Security Rules

Authentication Flows: Implemented Firebase Authentication (Email/Password and Google Sign-In) with protected route guards and persistent session handling.

User Profile Initialization: Provisioned default users/{uid} Firestore documents upon registration (totalXP: 0, level: 1, levelTitle: "Beginner", quizzesCompleted: 0, modulesCompleted: 0, goalsCompleted: 0, budgetsCompleted: 0, achievementCount: 0, streak: 1).

Firebase Project & Deployment Setup: Configured firebase.json, .firebaserc, Firestore composite indexes, and Firebase Hosting SPA rewrites.

Database Security (firestore.rules): Authored strict role- and owner-based security rules that allow users to manage only their own savings goals and profile metadata while blocking all direct client-side writes to protected fields (totalXP, level, levelTitle, achievementCount, quizAttempts, and leaderboard).

Member 2 — Quiz Engine, Gamification & Public Leaderboard

Financial Literacy Question Bank: Curated 30 structured financial literacy questions across core topics (Saving, Budgeting, Compound Interest, Debt Management, Investing, Emergency Funds) and difficulty tiers (Easy, Medium, Hard).

Server-Side Quiz Grading (getQuizQuestions & submitQuiz):

Strips correctIndex and explanation before sending questions to the client to prevent answer-key inspection.

Evaluates submitted answers securely on the server, awarding $20\text{ XP}$ base $+ 5\text{ XP}$ per correct answer.

Prevents duplicate XP claims on replay via attemptId checks inside Firestore transactions and stores audit records in quizAttempts.

Transactional XP & 5-Level Progression (awardXP):

Validates authentication, bounds XP awards ($0 < \text{amount} \le 100$), and enforces idempotencyKey uniqueness inside atomic Firestore transactions.

Automatically computes levels and titles across 5 tiers:

Level 1 ($0\text{ XP}$): Beginner

Level 2 ($100\text{ XP}$): Smart Saver

Level 3 ($300\text{ XP}$): Budget Builder

Level 4 ($600\text{ XP}$): Wealth Explorer

Level 5 ($1,000+\text{ XP}$): Money Champion

6-Badge Achievement System (getAchievements): Evaluates and unlocks first_steps, quiz_master, smart_saver, budget_hero, learning_streak, and finance_champion in userAchievements.

Privacy-Safe Public Leaderboard (getLeaderboard): Synchronizes non-sensitive display fields (displayName, totalXP, level, levelTitle, achievementCount) to leaderboard/{uid} without exposing private user attributes like email.

Frontend Components & Views: Built Quiz.jsx, Achievements.jsx, Leaderboard.jsx, LevelCard.jsx, and AchievementCard.jsx.

Member 3 — Savings Goal Assistant & Interactive Learning Simulators

Savings Goal Assistant:

Target Setup: Enables users to define custom savings targets (e.g., Emergency Fund, Gadget, Education, Travel) with target amounts, initial deposits, and target deadlines.

Progress & Pace Estimation: Dynamically calculates completion percentage, remaining shortfall, required daily/weekly/monthly contribution pace, and projected completion dates based on actual deposit history.

Practical Reminders: Generates actionable check-in prompts, streak nudges, and milestone alerts when users fall behind or approach key target thresholds ($25\%$, $50\%$, $75\%$, $100\%$).

Interactive Learning Simulators:

Built hands-on financial decision simulators (such as 50/30/20 budget allocation, compound growth visualization, and expense trade-off scenarios).

Integrated directly with Member 2's awardXP Cloud Function using unique idempotencyKey tokens and extraUserUpdates (modulesCompletedDelta, goalsCompletedDelta, budgetsCompletedDelta, streak) to trigger real-time XP gains and badge unlocks (smart_saver, budget_hero, learning_streak).

Member 4 — Unified UI/UX, Dashboard & Frontend Routing

Application Shell & Routing (App.jsx): Unified all four modules into a cohesive, responsive single-page application with persistent navigation across Dashboard, Savings Goal Assistant, Learning Simulators, Quiz Arena, Achievements, Leaderboard, and Profile.

Unified Learner Dashboard: Integrated LevelCard, active savings goal progress rings, upcoming practical reminders, recent badge unlocks, and quick-launch simulator/quiz cards into a single home view.

Responsive Design System: Standardized typography, color tokens, loading skeletons, toast notifications for XP/badge unlocks, and mobile-first layouts using Tailwind CSS and Lucide icons.

System Architecture & Data Flow

┌─────────────────────────────────────────────────────────────────────────┐
│                        React + Vite Frontend (Member 4)                 │
│  Auth Views (M1) │ Savings Goals & Simulators (M3) │ Quiz & Ranks (M2)  │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ Firebase SDK (Auth + HTTPS Callable)
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    Firebase Cloud Functions v2 (Node.js)                │
│  getQuizQuestions │ submitQuiz │ awardXP │ getAchievements │ Leaderboard │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ Atomic Firestore Transactions
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                  Cloud Firestore + Security Rules (Member 1)            │
│   users/{uid} │ savingsGoals │ quizAttempts │ userAchievements │ board   │
└─────────────────────────────────────────────────────────────────────────┘


Firestore Data Model

Collection

Managed By

Purpose & Key Fields

users/{uid}

M1 + M2 + M3

Core profile (displayName, email, totalXP, level, levelTitle, quizzesCompleted, modulesCompleted, goalsCompleted, budgetsCompleted, achievementCount, streak)

users/{uid}/savingsGoals/{goalId}

M3

Savings target amount, saved amount, deadline, contribution history, reminder schedule, completion status

quizAttempts/{attemptId}

M2

Server-verified quiz audit trail (uid, score, totalQuestions, xpAwarded, submittedAt)

userAchievements/{uid}

M2

Unlocked badge IDs and timestamps for each learner

xpTransactions/{uid}_{key}

M2 + M3

Idempotency ledger preventing duplicate XP claims across quizzes, goals, and simulators

leaderboard/{uid}

M2

Public projection (displayName, totalXP, level, levelTitle, achievementCount) — excludes private PII

Tech Stack

Frontend: React, Vite, Tailwind CSS, Lucide React

Backend: Firebase Cloud Functions v2 (Node.js 20)

Database & Auth: Cloud Firestore, Firebase Authentication

Hosting & Tooling: Firebase Hosting, Firebase Emulator Suite

Repository Structure

FinQuest-AI/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AchievementCard.jsx     # Badge card UI (Member 2)
│   │   │   ├── LevelCard.jsx           # XP progress bar & level title card (Member 2)
│   │   │   └── ...                     # Navigation, Goal cards & shared UI (Members 3 & 4)
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx           # Unified learner overview (Member 4)
│   │   │   ├── SavingsGoals.jsx        # Target setup, pace estimator & reminders (Member 3)
│   │   │   ├── Simulators.jsx          # Interactive budgeting & finance simulators (Member 3)
│   │   │   ├── Quiz.jsx                # Category/difficulty quiz interface (Member 2)
│   │   │   ├── Achievements.jsx        # 6-badge trophy showcase (Member 2)
│   │   │   └── Leaderboard.jsx         # Public learner rankings (Member 2)
│   │   ├── firebase.js                 # Firebase SDK & Emulator initialization (Member 1)
│   │   └── App.jsx                     # Central router & layout shell (Member 4)
│   └── package.json
├── functions/
│   ├── src/
│   │   └── index.js                    # Callable Cloud Functions & XP transaction engine (Member 2)
│   ├── test-local.js                   # Automated verification script for XP, levels & idempotency
│   └── package.json
├── firebase.json                       # Hosting, Functions & Firestore config (Member 1)
├── firestore.rules                     # Security rules & PII protection (Member 1)
├── firestore.indexes.json              # Composite query indexes (Member 1)
└── .firebaserc                         # Target Firebase project mapping (Member 1)


Local Setup & Development

1. Prerequisites

Node.js v18 or v20

Firebase CLI: npm install -g firebase-tools

2. Install Dependencies

cd functions && npm install
cd ../frontend && npm install


3. Configure Environment Variables

Create frontend/.env with your Firebase project credentials:

VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_USE_EMULATORS=true


4. Run Locally with Firebase Emulator Suite

Start Auth, Firestore, and Cloud Functions emulators from the root directory:

firebase emulators:start --only auth,firestore,functions


In a second terminal, launch the Vite frontend:

cd frontend
npm run dev


5. Verify Backend Logic

Run the local verification test suite inside functions/:

cd functions
node test-local.js


Production Build & Firebase Deployment

Set VITE_USE_EMULATORS=false in frontend/.env and generate the production frontend bundle:

cd frontend
npm run build


Authenticate with Firebase CLI, select your team project (requires the Blaze pay-as-you-go plan for Cloud Functions v2), and deploy all services:

firebase login
firebase use <your-firebase-project-id>
firebase deploy --only firestore,functions,hosting


Project Information

Project Title: FinQuest AI

Problem Statement: Savings Goal Assistant — Help users set a savings target, estimate progress, and receive practical reminders

Team: Code Crafters (FQ-02)
