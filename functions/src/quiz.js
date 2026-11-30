const { QUIZ_QUESTIONS } = require("./quizData");
const { awardXPTransactional } = require("./gamification");

function getSafeQuizQuestions({ category = "All", difficulty = "All" }) {
  return QUIZ_QUESTIONS.filter((q) => {
    const catMatch = category === "All" || q.category === category;
    const diffMatch = difficulty === "All" || q.difficulty === difficulty;
    return catMatch && diffMatch;
  }).map(({ id, category: cat, difficulty: diff, question, options }) => ({
    id,
    category: cat,
    difficulty: diff,
    question,
    options
  }));
}

async function gradeAndRewardQuiz(db, { uid, attemptId, answers }) {
  if (!Array.isArray(answers) || answers.length === 0) {
    throw new Error("No quiz answers submitted.");
  }

  let correctCount = 0;
  const results = [];

  for (const ans of answers) {
    const q = QUIZ_QUESTIONS.find((item) => item.id === ans.questionId);
    if (!q) continue;
    const isCorrect = Number(ans.selectedIndex) === q.correctIndex;
    if (isCorrect) correctCount += 1;

    results.push({
      questionId: q.id,
      question: q.question,
      selectedIndex: ans.selectedIndex,
      correctIndex: q.correctIndex,
      isCorrect,
      explanation: q.explanation
    });
  }

  const totalQuestions = results.length;
  const scorePercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const xpEarned = 20 + correctCount * 5;
  const safeAttemptKey = attemptId ? `quiz_${attemptId}` : `quiz_${Date.now()}`;

  const xpResult = await awardXPTransactional(db, {
    uid,
    amount: xpEarned,
    reason: `Completed Financial Quiz (${correctCount}/${totalQuestions} correct)`,
    idempotencyKey: safeAttemptKey,
    extraUserUpdates: { quizzesCompletedDelta: 1 }
  });

  await db.collection("quizAttempts").doc(`${uid}_${safeAttemptKey}`).set(
    {
      uid,
      correctCount,
      totalQuestions,
      scorePercent,
      xpEarned: xpResult.alreadyClaimed ? 0 : xpEarned,
      createdAt: new Date()
    },
    { merge: true }
  );

  return {
    correctCount,
    totalQuestions,
    scorePercent,
    results,
    ...xpResult
  };
}

module.exports = { getSafeQuizQuestions, gradeAndRewardQuiz };
