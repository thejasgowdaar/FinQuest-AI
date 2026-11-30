const { calculateLevel, ACHIEVEMENTS_CATALOG } = require("./src/gamification");
const { QUIZ_QUESTIONS, QUIZ_CATEGORIES } = require("./src/quizData");
const { getSafeQuizQuestions, gradeAndRewardQuiz } = require("./src/quiz");

// 1. Question bank & leak checks
const safeQuestions = getSafeQuizQuestions({ category: "All", difficulty: "All" });
console.log("Total questions in bank:", QUIZ_QUESTIONS.length);
console.log("Categories count:", QUIZ_CATEGORIES.length);
console.log("Safe questions returned:", safeQuestions.length);
console.log("Has correctIndex leaked?:", "correctIndex" in safeQuestions[0]);

// 2. Savings Goal Assistant level threshold checks (0, 100, 300, 600, 1000 XP)
console.log("0 XP ->", calculateLevel(0).title);
console.log("100 XP ->", calculateLevel(100).title);
console.log("300 XP ->", calculateLevel(300).title);
console.log("600 XP ->", calculateLevel(600).title);
console.log("1050 XP ->", calculateLevel(1050).title);
console.log("Achievements count:", ACHIEVEMENTS_CATALOG.length);

// 3. In-memory mock Firestore for transactional quiz + duplicate-claim test
function createMockDb(initialUser) {
  const store = {
    users: { [initialUser.uid]: { ...initialUser } },
    xpActivities: {},
    userAchievements: {},
    leaderboard: {},
    quizAttempts: {}
  };

  const makeDocRef = (col, id) => ({
    id,
    path: `${col}/${id}`,
    get: async () => ({
      exists: Boolean(store[col][id]),
      data: () => ({ ...store[col][id] })
    }),
    set: async (data, opts = {}) => {
      store[col][id] = opts.merge ? { ...(store[col][id] || {}), ...data } : { ...data };
    },
    update: async (data) => {
      store[col][id] = { ...(store[col][id] || {}), ...data };
    }
  });

  return {
    _store: store,
    collection: (col) => ({
      doc: (id = `doc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`) => makeDocRef(col, id)
    }),
    runTransaction: async (fn) => {
      const tx = {
        get: (ref) => ref.get(),
        set: (ref, data, opts) => ref.set(data, opts),
        update: (ref, data) => ref.update(data)
      };
      return await fn(tx);
    }
  };
}

(async () => {
  const mockDb = createMockDb({
    uid: "user_goal_1",
    name: "Goal Saver",
    totalXP: 80,
    level: 1,
    levelTitle: "Goal Starter",
    quizzesCompleted: 0,
    modulesCompleted: 0,
    goalsCompleted: 0,
    budgetsCompleted: 0,
    achievementCount: 0,
    streak: 1
  });

  const firstAttempt = await gradeAndRewardQuiz(mockDb, {
    uid: "user_goal_1",
    attemptId: "goal_attempt_101",
    answers: [
      { questionId: "q1", selectedIndex: 1 },
      { questionId: "q2", selectedIndex: 1 }
    ]
  });

  console.log("First attempt XP awarded:", firstAttempt.xpAwarded, "| Total XP:", firstAttempt.totalXP, "| Level:", firstAttempt.level);

  const duplicateAttempt = await gradeAndRewardQuiz(mockDb, {
    uid: "user_goal_1",
    attemptId: "goal_attempt_101",
    answers: [
      { questionId: "q1", selectedIndex: 1 },
      { questionId: "q2", selectedIndex: 1 }
    ]
  });

  console.log("Duplicate blocked?:", duplicateAttempt.alreadyClaimed, "| XP awarded:", duplicateAttempt.xpAwarded, "| Total XP:", duplicateAttempt.totalXP);
  console.log("Leaderboard entry:", mockDb._store.leaderboard["user_goal_1"]);
})();
