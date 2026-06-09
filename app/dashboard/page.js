'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getResults, getUserStats, updateUserStats } from '@/utils/storage';
import StatisticsCard from '@/components/StatisticsCard';

export default function DashboardPage() {
  const [results, setResults] = useState([]);
  const [stats, setStats] = useState({ totalTests: 0, averageScore: 0, bestScore: 0 });

  useEffect(() => {
    const loadedResults = getResults();
    setResults(loadedResults.reverse());
    setStats(getUserStats());
  }, []);

  const typeIcons = { listening: '🎧', reading: '📖', writing: '✍️' };

  const getScoreColor = (score) => {
    if (score >= 7) return 'text-success';
    if (score >= 5) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-text">Dashboard</h1>
        <p className="mt-2 text-text-secondary">Track your IELTS practice progress.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        <StatisticsCard label="Tests Taken" value={stats.totalTests} />
        <StatisticsCard label="Average Score" value={stats.averageScore > 0 ? `${stats.averageScore}%` : '--'} />
        <StatisticsCard label="Best Score" value={stats.bestScore > 0 ? `${stats.bestScore}%` : '--'} />
      </div>

      {results.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-border">
          <p className="text-4xl mb-4">📝</p>
          <h2 className="text-xl font-semibold text-text mb-2">No Test History Yet</h2>
          <p className="text-text-secondary mb-6">Start your first mock test to see your results here.</p>
          <Link
            href="/tests"
            className="inline-flex items-center px-5 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-all"
          >
            Take a Test
          </Link>
        </div>
      ) : (
        <div>
          <h2 className="font-semibold text-text mb-4">Recent Attempts</h2>
          <div className="space-y-3">
            {results.map((r) => (
              <Link
                key={r.id}
                href={`/result/${r.id}`}
                className="block bg-white rounded-xl border border-border p-4 sm:p-5 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{typeIcons[r.testType] || '📝'}</span>
                    <div>
                      <h3 className="font-medium text-text text-sm">{r.testTitle}</h3>
                      <p className="text-xs text-text-secondary">
                        {new Date(r.completedAt).toLocaleDateString('en-US', {
                          year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary">{r.scaledScore?.toFixed(1)}</p>
                    <p className="text-xs text-text-secondary">Band Score</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2 py-1 bg-primary-light text-primary rounded">Score: {r.percentage}%</span>
                  <span className={`px-2 py-1 rounded ${r.accuracy >= 70 ? 'bg-green-50 text-success' : 'bg-amber-50 text-amber-600'}`}>
                    Accuracy: {r.accuracy}%
                  </span>
                  <span className="px-2 py-1 bg-surface text-text-secondary rounded">
                    {r.correctCount}/{r.totalQuestions} Correct
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
