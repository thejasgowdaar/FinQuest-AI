const admin = require("firebase-admin");

const LEVELS = [
  { level: 1, title: "Goal Starter", minXP: 0, maxXP: 99 },
  { level: 2, title: "Target Planner", minXP: 100, maxXP: 299 },
  { level: 3, title: "Pace Tracker", minXP: 300, maxXP: 599 },
  { level: 4, title: "Habit Builder", minXP: 600, maxXP: 999 },
  { level: 5, title: "Goal Champion", minXP: 1000, maxXP: 999999 }
];

const ACHIEVEMENTS_CATALOG = [
  {
    id: "first_steps",
    title: "First Target Set",
    description: "Complete your first savings goal or lesson.",
    icon: "BookOpen"
  },
  {
    id: "quiz_master",
    title: "Goal Quiz Pro",
    description: "Complete five goal-planning quizzes.",
    icon: "Award"
  },
  {
    id: "smart_saver",
    title: "Target Achiever",
    description: "Complete a savings goal target.",
    icon: "PiggyBank"
  },
  {
    id: "budget_hero",
    title: "Pace Keeper",
    description: "Stay on track with a savings budget.",
    icon: "PieChart"
  },
  {
    id: "learning_streak",
    title: "Reminder Streak",
    description: "Maintain a seven-day savings check-in streak.",
    icon: "Flame"
  },
  {
    id: "finance_champion",
    title: "Goal Champion",
    description: "Reach level five in savings mastery.",
    icon: "Trophy"
  }
];

function calculateLevel(totalXP = 0) {
  const safeXP = Math.max(0, Number(totalXP) || 0);
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (safeXP >= LEVELS[i].minXP) {
      return LEVELS[i];
    }
  }
  return LEVELS[0];
}

function evaluateUnlockedAchievements(userDoc, newlyUnlockedIds = new Set()) {
  const unlocked = new Set(newlyUnlockedIds);

  if ((userDoc.modulesCompleted || 0) >= 1 || (userDoc.goalsCompleted || 0) >= 1) {
    unlocked.add("first_steps");
  }
  if ((userDoc.quizzesCompleted || 0) >= 5) {
    unlocked.add("quiz_master");
  }
  if ((userDoc.goalsCompleted || 0) >= 1) {
    unlocked.add("smart_saver");
  }
  if ((userDoc.budgetsCompleted || 0) >= 1) {
    unlocked.add("budget_hero");
  }
  if ((userDoc.streak || 0) >= 7) {
    unlocked.add("learning_streak");
  }
  if ((userDoc.level || 1) >= 5) {
    unlocked.add("finance_champion");
  }

  return Array.from(unlocked);
}

async function awardXPTransactional(db, {
  uid,
  amount,
  reason = "goal_activity",
  idempotencyKey,
  extraUserUpdates = {}
}) {
  if (!uid) {
    throw new Error("User ID is required to award XP.");
  }

  const numericAmount = Number(amount);
  if (!Number.isFinite(numericAmount) || numericAmount <= 0 || numericAmount > 100) {
    throw new Error("XP amount must be a positive number up to 100.");
  }

  const userRef = db.collection("users").doc(uid);
  const activityRef = idempotencyKey
    ? db.collection("xpActivities").doc(`${uid}_${idempotencyKey}`)
    : db.collection("xpActivities").doc();

  return db.runTransaction(async (tx) => {
    const [userSnap, activitySnap] = await Promise.all([
      tx.get(userRef),
      tx.get(activityRef)
    ]);

    if (!userSnap.exists) {
      throw new Error(`User profile not found for uid: ${uid}`);
    }

    if (idempotencyKey && activitySnap.exists) {
      const existingUser = userSnap.data() || {};
      const levelInfo = calculateLevel(existingUser.totalXP || 0);
      return {
        alreadyClaimed: true,
        xpAwarded: 0,
        totalXP: existingUser.totalXP || 0,
        level: levelInfo.level,
        levelTitle: levelInfo.title,
        newlyUnlockedAchievements: []
      };
    }

    const userData = userSnap.data() || {};
    const currentXP = Number(userData.totalXP || 0);
    const nextXP = currentXP + numericAmount;
    const nextLevelInfo = calculateLevel(nextXP);

    const updatedUser = {
      ...userData,
      totalXP: nextXP,
      level: nextLevelInfo.level,
      levelTitle: nextLevelInfo.title,
      quizzesCompleted: (userData.quizzesCompleted || 0) + (extraUserUpdates.quizzesCompletedDelta || 0),
      modulesCompleted: (userData.modulesCompleted || 0) + (extraUserUpdates.modulesCompletedDelta || 0),
      goalsCompleted: (userData.goalsCompleted || 0) + (extraUserUpdates.goalsCompletedDelta || 0),
      budgetsCompleted: (userData.budgetsCompleted || 0) + (extraUserUpdates.budgetsCompletedDelta || 0),
      streak: extraUserUpdates.streak !== undefined ? extraUserUpdates.streak : (userData.streak || 1)
    };

    const existingBadgesSnap = await tx.get(db.collection("userAchievements").doc(uid));
    const priorUnlocked = existingBadgesSnap.exists
      ? (existingBadgesSnap.data().unlockedIds || [])
      : [];
    const priorSet = new Set(priorUnlocked);

    const allUnlocked = evaluateUnlockedAchievements(updatedUser, priorSet);
    const newlyUnlockedAchievements = allUnlocked.filter((id) => !priorSet.has(id));
    updatedUser.achievementCount = allUnlocked.length;

    tx.update(userRef, {
      totalXP: updatedUser.totalXP,
      level: updatedUser.level,
      levelTitle: updatedUser.levelTitle,
      quizzesCompleted: updatedUser.quizzesCompleted,
      modulesCompleted: updatedUser.modulesCompleted,
      goalsCompleted: updatedUser.goalsCompleted,
      budgetsCompleted: updatedUser.budgetsCompleted,
      streak: updatedUser.streak,
      achievementCount: updatedUser.achievementCount,
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    tx.set(activityRef, {
      uid,
      amount: numericAmount,
      reason,
      idempotencyKey: idempotencyKey || null,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });

    tx.set(
      db.collection("userAchievements").doc(uid),
      {
        uid,
        unlockedIds: allUnlocked,
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      },
      { merge: true }
    );

    const leaderboardRef = db.collection("leaderboard").doc(uid);
    tx.set(
      leaderboardRef,
      {
        uid,
        name: userData.name || userData.displayName || "Goal Saver",
        totalXP: updatedUser.totalXP,
        level: updatedUser.level,
        levelTitle: updatedUser.levelTitle,
        achievementCount: updatedUser.achievementCount,
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      },
      { merge: true }
    );

    return {
      alreadyClaimed: false,
      xpAwarded: numericAmount,
      totalXP: updatedUser.totalXP,
      level: updatedUser.level,
      levelTitle: updatedUser.levelTitle,
      achievementCount: updatedUser.achievementCount,
      newlyUnlockedAchievements
    };
  });
}

module.exports = {
  LEVELS,
  ACHIEVEMENTS_CATALOG,
  calculateLevel,
  evaluateUnlockedAchievements,
  awardXPTransactional
};
