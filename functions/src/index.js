const { onCall, HttpsError } = require("firebase-functions/v2/https");
const admin = require("firebase-admin");
const { ACHIEVEMENTS_CATALOG, awardXPTransactional } = require("./gamification");
const { getSafeQuizQuestions, gradeAndRewardQuiz } = require("./quiz");

admin.initializeApp();
const db = admin.firestore();

exports.getQuizQuestions = onCall((request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Login required.");
  const { category = "All", difficulty = "All" } = request.data || {};
  return { questions: getSafeQuizQuestions({ category, difficulty }) };
});

exports.submitQuiz = onCall(async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Login required.");
  try {
    const { attemptId, answers } = request.data || {};
    return await gradeAndRewardQuiz(db, { uid: request.auth.uid, attemptId, answers });
  } catch (err) {
    throw new HttpsError("invalid-argument", err.message);
  }
});

exports.awardXP = onCall(async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Login required.");
  const { amount, reason, idempotencyKey, extraUserUpdates } = request.data || {};
  if (typeof amount !== "number" || amount <= 0 || amount > 100) {
    throw new HttpsError("invalid-argument", "Invalid XP reward amount.");
  }
  try {
    return await awardXPTransactional(db, {
      uid: request.auth.uid,
      amount,
      reason: reason || "Activity Reward",
      idempotencyKey: idempotencyKey || null,
      extraUserUpdates: extraUserUpdates || {}
    });
  } catch (err) {
    throw new HttpsError("internal", err.message);
  }
});

exports.getAchievements = onCall(async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Login required.");
  const snap = await db.collection("userAchievements").where("uid", "==", request.auth.uid).get();
  const unlockedMap = {};
  snap.forEach((doc) => {
    unlockedMap[doc.data().achievementId] = doc.data();
  });

  const achievements = ACHIEVEMENTS_CATALOG.map((badge) => ({
    ...badge,
    unlocked: Boolean(unlockedMap[badge.id]),
    unlockedAt: unlockedMap[badge.id]?.unlockedAt || null
  }));

  return { achievements };
});

exports.getLeaderboard = onCall(async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Login required.");
  const snap = await db.collection("leaderboard").orderBy("totalXP", "desc").limit(20).get();
  const leaders = [];
  let rank = 1;
  snap.forEach((doc) => {
    const d = doc.data();
    leaders.push({
      rank: rank++,
      uid: d.uid,
      name: d.name,
      totalXP: d.totalXP || 0,
      level: d.level || 1,
      levelTitle: d.levelTitle || "Beginner",
      achievementCount: d.achievementCount || 0
    });
  });
  return { leaders };
});
