const EXAM_PROGRESS_KEY = 'ielts-exam-progress';
const EXAM_RESULTS_KEY = 'ielts-exam-results';
const USER_STATS_KEY = 'ielts-user-stats';

export const saveProgress = (examId, data) => {
  try {
    const allProgress = JSON.parse(localStorage.getItem(EXAM_PROGRESS_KEY) || '{}');
    allProgress[examId] = { ...data, lastUpdated: Date.now() };
    localStorage.setItem(EXAM_PROGRESS_KEY, JSON.stringify(allProgress));
  } catch (e) {
    console.error('Error saving progress:', e);
  }
};

export const getProgress = (examId) => {
  try {
    const allProgress = JSON.parse(localStorage.getItem(EXAM_PROGRESS_KEY) || '{}');
    return allProgress[examId] || null;
  } catch (e) {
    console.error('Error getting progress:', e);
    return null;
  }
};

export const clearProgress = (examId) => {
  try {
    const allProgress = JSON.parse(localStorage.getItem(EXAM_PROGRESS_KEY) || '{}');
    delete allProgress[examId];
    localStorage.setItem(EXAM_PROGRESS_KEY, JSON.stringify(allProgress));
  } catch (e) {
    console.error('Error clearing progress:', e);
  }
};

export const saveResult = (result) => {
  try {
    const allResults = JSON.parse(localStorage.getItem(EXAM_RESULTS_KEY) || '[]');
    allResults.push({ ...result, completedAt: new Date().toISOString() });
    localStorage.setItem(EXAM_RESULTS_KEY, JSON.stringify(allResults));
  } catch (e) {
    console.error('Error saving result:', e);
  }
};

export const getResults = () => {
  try {
    return JSON.parse(localStorage.getItem(EXAM_RESULTS_KEY) || '[]');
  } catch (e) {
    console.error('Error getting results:', e);
    return [];
  }
};

export const getResultById = (resultId) => {
  const results = getResults();
  return results.find(r => r.id === resultId) || null;
};

export const updateUserStats = () => {
  const results = getResults();
  const totalTests = results.length;
  if (totalTests === 0) {
    localStorage.setItem(USER_STATS_KEY, JSON.stringify({
      totalTests: 0,
      averageScore: 0,
      bestScore: 0,
    }));
    return { totalTests: 0, averageScore: 0, bestScore: 0 };
  }
  const scores = results.map(r => r.overallScore || 0);
  const averageScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  const bestScore = Math.max(...scores);
  const stats = { totalTests, averageScore, bestScore };
  localStorage.setItem(USER_STATS_KEY, JSON.stringify(stats));
  return stats;
};

export const getUserStats = () => {
  try {
    const stats = localStorage.getItem(USER_STATS_KEY);
    if (stats) return JSON.parse(stats);
    return updateUserStats();
  } catch (e) {
    return { totalTests: 0, averageScore: 0, bestScore: 0 };
  }
};
