'use client';
import { useMemo } from 'react';

export default function ExamBottomNav({
  parts,
  currentPart,
  onPartChange,
  questions,
  currentQuestionIndex,
  onQuestionClick,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  answers,
  visitedQuestions,
  isLocked,
}) {
  const getState = (qId) => {
    if (answers[qId] !== undefined && answers[qId] !== null && answers[qId] !== '') return 'answered';
    if (visitedQuestions?.has(qId)) return 'visited';
    return 'not-visited';
  };

  const stateStyles = {
    answered: 'bg-emerald-500 text-white border-emerald-500 shadow-sm',
    visited: 'bg-blue-50 text-blue-700 border-blue-300',
    'not-visited': 'bg-white text-gray-500 border-gray-200 hover:border-gray-400 hover:bg-gray-50',
  };

  const currentQ = questions?.[currentQuestionIndex];
  const currentNumber = currentQ?.number || 1;

  return (
    <div className="bg-white border-t border-gray-200">
      <div className="flex items-center border-b border-gray-100 overflow-x-auto scrollbar-hide">
        {parts?.map(p => (
          <button
            key={p.id || p.number}
            onClick={() => !isLocked && onPartChange(p.number)}
            className={`relative px-3 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-sm font-medium transition-colors whitespace-nowrap ${
              currentPart === p.number
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700 border-b-2 border-transparent'
            } ${isLocked ? 'cursor-not-allowed opacity-60' : ''}`}
          >
            P{p.number}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between px-2 sm:px-4 py-1.5 sm:py-2">
        <div className="hidden sm:flex items-center gap-2 lg:gap-3 text-[11px] lg:text-xs text-gray-500 overflow-x-auto scrollbar-hide">
          {parts?.map(p => {
            const answered = (p.questions || []).filter(
              q => answers[q.id] !== undefined && answers[q.id] !== ''
            ).length;
            const total = p.questions?.length || 0;
            return (
              <div key={p.id || p.number} className="flex items-center gap-1 whitespace-nowrap">
                <span className="font-medium text-gray-700">Part {p.number}</span>
                <span className="hidden lg:inline">({answered} of {total})</span>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide flex-1 mx-2 sm:mx-0 sm:flex-none sm:justify-center">
          {questions?.map((q, idx) => {
            const state = getState(q.id);
            const isActive = idx === currentQuestionIndex;
            return (
              <button
                key={q.id}
                onClick={() => !isLocked && onQuestionClick(idx)}
                className={`w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 rounded-lg text-[10px] sm:text-xs font-medium border transition-all flex items-center justify-center shrink-0 ${
                  stateStyles[state]
                } ${isActive ? 'ring-2 ring-blue-400 ring-offset-1 scale-110' : ''} ${isLocked ? 'cursor-not-allowed' : ''}`}
                title={`Question ${q.number}`}
              >
                {q.number}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            onClick={onPrev}
            disabled={!hasPrev || isLocked}
            className="w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9 rounded-lg bg-gray-900 text-white flex items-center justify-center hover:bg-gray-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Previous question"
          >
            <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={onNext}
            disabled={!hasNext || isLocked}
            className="w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9 rounded-lg bg-gray-900 text-white flex items-center justify-center hover:bg-gray-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Next question"
          >
            <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
