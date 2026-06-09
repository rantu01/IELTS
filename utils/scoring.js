export const calculateScore = (answers, sections) => {
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;
  const totalQuestions = sections.reduce((sum, s) => sum + s.questions.length, 0);
  const sectionScores = [];

  sections.forEach(section => {
    let sectionCorrect = 0;
    section.questions.forEach(q => {
      const userAnswer = answers[q.id];
      if (userAnswer === undefined || userAnswer === null || userAnswer === '') {
        unansweredCount++;
      } else if (q.type === 'writing') {
        return;
      } else if (String(userAnswer) === String(q.correctAnswer)) {
        correctCount++;
        sectionCorrect++;
      } else {
        wrongCount++;
      }
    });
    sectionScores.push({
      sectionId: section.id,
      sectionTitle: section.title,
      correct: sectionCorrect,
      total: section.questions.length,
      percentage: Math.round((sectionCorrect / section.questions.length) * 100),
    });
  });

  const attemptedQuestions = totalQuestions - unansweredCount;
  const accuracy = attemptedQuestions > 0
    ? Math.round((correctCount / attemptedQuestions) * 100)
    : 0;

  const percentage = totalQuestions > 0
    ? Math.round((correctCount / totalQuestions) * 100)
    : 0;

  const scaledScore = getIELTSScore(percentage);

  return {
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    attemptedQuestions,
    accuracy,
    percentage,
    scaledScore,
    sectionScores,
  };
};

export const getIELTSScore = (percentage) => {
  if (percentage >= 99) return 9.0;
  if (percentage >= 92) return 8.5;
  if (percentage >= 85) return 8.0;
  if (percentage >= 78) return 7.5;
  if (percentage >= 70) return 7.0;
  if (percentage >= 62) return 6.5;
  if (percentage >= 54) return 6.0;
  if (percentage >= 46) return 5.5;
  if (percentage >= 38) return 5.0;
  if (percentage >= 30) return 4.5;
  if (percentage >= 22) return 4.0;
  if (percentage >= 15) return 3.5;
  if (percentage >= 10) return 3.0;
  return 2.5;
};

export const calculateWritingScore = (wordCount, type) => {
  const minWords = type === 'task1' ? 150 : 250;
  const baseScore = wordCount >= minWords ? 6.0 : 4.0;
  const bonus = Math.min(2, Math.floor(Math.max(0, wordCount - minWords) / 50) * 0.5);
  return Math.min(9, baseScore + bonus);
};
