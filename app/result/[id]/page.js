'use client';
import { use, useState, useMemo } from 'react';
import Link from 'next/link';

const RESULT_KEY = 'ielts-exam-results';

function getResultById(id) {
  try {
    const all = JSON.parse(localStorage.getItem(RESULT_KEY) || '[]');
    return all.find(r => r.id === id) || null;
  } catch { return null; }
}

export default function ResultPage({ params }) {
  const resolvedParams = use(params);
  const result = getResultById(resolvedParams.id);
  const [reviewMode, setReviewMode] = useState(false);
  const [reviewQIdx, setReviewQIdx] = useState(0);

  const scoreData = useMemo(() => {
    if (!result) return null;
    const total = result.totalQuestions || 0;
    const answered = Object.keys(result.answers || {}).length;
    return { total, answered, unanswered: total - answered };
  }, [result]);

  if (!result) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Result Not Found</h1>
        <p className="text-gray-500 mb-6">This result has been cleared from browser storage.</p>
        <Link href="/tests" className="inline-flex items-center px-5 py-2.5 bg-[#2563EB] text-white font-medium rounded-lg hover:bg-[#1D4ED8] transition-all">
          Browse Tests
        </Link>
        <Link href="/dashboard" className="inline-flex items-center px-5 py-2.5 ml-3 border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-all">
          Dashboard
        </Link>
      </div>
    );
  }

  if (reviewMode) {
    const allParts = result.parts || [];
    const allQuestions = allParts.flatMap(p => p.questions || []);
    const q = allQuestions[reviewQIdx];
    if (!q) {
      setReviewMode(false);
      return null;
    }
    const userAns = result.answers?.[q.id];
    const isCorrect = q.answer !== undefined ? String(userAns) === String(q.answer) : null;

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <button onClick={() => setReviewMode(false)} className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-[#2563EB] transition-colors mb-6">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          Back to Summary
        </button>

        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xs text-gray-400 font-medium">Question {q.number}</span>
              <h3 className="font-medium text-gray-900 mt-1">{q.question || q.label}</h3>
            </div>
            {isCorrect === true && <span className="px-3 py-1 bg-green-50 text-green-600 text-sm font-medium rounded-lg">Correct</span>}
            {isCorrect === false && <span className="px-3 py-1 bg-red-50 text-red-600 text-sm font-medium rounded-lg">Incorrect</span>}
            {isCorrect === null && <span className="px-3 py-1 bg-gray-50 text-gray-500 text-sm font-medium rounded-lg">Unanswered</span>}
          </div>

          {q.type !== 'writing' && q.answer !== undefined && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-3">
              <p className="text-sm font-medium text-green-700 mb-1">Correct Answer</p>
              <p className="text-sm text-gray-700">
                {q.options ? `${String.fromCharCode(65 + Number(q.answer))}. ${q.options[q.answer]}` : q.answer}
              </p>
            </div>
          )}

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm font-medium text-[#2563EB] mb-1">Explanation</p>
            <p className="text-sm text-gray-600 leading-relaxed">{q.explanation || 'No explanation available.'}</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={() => setReviewQIdx(i => Math.max(0, i - 1))}
            disabled={reviewQIdx === 0}
            className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all ${reviewQIdx === 0 ? 'border-gray-200 text-gray-300 cursor-not-allowed' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}
          >
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              Previous
            </span>
          </button>
          <span className="text-xs text-gray-400">Q{reviewQIdx + 1} of {allQuestions.length}</span>
          <button
            onClick={() => setReviewQIdx(i => Math.min(allQuestions.length - 1, i + 1))}
            disabled={reviewQIdx >= allQuestions.length - 1}
            className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all ${reviewQIdx >= allQuestions.length - 1 ? 'border-gray-200 text-gray-300 cursor-not-allowed' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}
          >
            <span className="flex items-center gap-1.5">
              Next
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Test Results</h1>
        <p className="mt-2 text-gray-500">{result.testTitle}</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 mb-6 text-center">
        <p className="text-sm text-gray-500 mb-3">Questions Answered</p>
        <p className="text-5xl sm:text-6xl font-bold text-[#2563EB]">
          {scoreData?.answered || 0}
          <span className="text-2xl text-gray-400"> / {scoreData?.total || 0}</span>
        </p>
        <p className="text-sm text-gray-500 mt-3">
          {scoreData?.unanswered > 0 ? `${scoreData.unanswered} unanswered` : 'All questions answered'}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
          <p className="text-xs text-gray-500 mb-1">Answered</p>
          <p className="text-xl font-bold text-green-600">{scoreData?.answered || 0}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
          <p className="text-xs text-gray-500 mb-1">Unanswered</p>
          <p className="text-xl font-bold text-amber-600">{scoreData?.unanswered || 0}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 text-center">
          <p className="text-xs text-gray-500 mb-1">Total</p>
          <p className="text-xl font-bold text-gray-900">{scoreData?.total || 0}</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => setReviewMode(true)}
          className="flex-1 px-5 py-3 bg-[#2563EB] text-white text-sm font-medium rounded-xl hover:bg-[#1D4ED8] transition-all text-center"
        >
          Review Answers
        </button>
        <Link href="/tests" className="flex-1 px-5 py-3 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50 transition-all text-center">
          Try Another Test
        </Link>
      </div>
    </div>
  );
}
