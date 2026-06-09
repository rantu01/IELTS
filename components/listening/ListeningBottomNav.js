'use client';
import { useMemo } from 'react';

export default function ListeningBottomNav({
  parts,
  currentQuestionIndex,
  questions,
  answers,
  visitedQuestions,
  onQuestionClick,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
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
  const currentNumber = currentQ?.number || 31;

  return (
    <div className="bg-white border-t border-gray-200">
      <div className="flex items-center justify-between px-4 sm:px-6 py-2.5">
        <div className="flex items-center gap-3 sm:gap-4 text-xs text-gray-500">
          {parts?.filter(p => p.number <= 4).map(part => {
            const partQuestions = questions.filter(q => {
              if (part.number === 4) return q.number >= 31 && q.number <= 40;
              return false;
            });
            const answeredCount = partQuestions.filter(q => answers[q.id] !== undefined && answers[q.id] !== '').length;
            return (
              <div key={part.id} className="flex items-center gap-1">
                <span className="font-medium text-gray-700">Part {part.number}</span>
                <span>({answeredCount} of {partQuestions.length})</span>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1">
            {questions?.map((q, idx) => {
              const state = getState(q.id);
              const isActive = idx === currentQuestionIndex;
              return (
                <button
                  key={q.id}
                  onClick={() => onQuestionClick(idx)}
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-xs font-medium border transition-all flex items-center justify-center ${
                    stateStyles[state]
                  } ${isActive ? 'ring-2 ring-blue-400 ring-offset-1 scale-110' : ''}`}
                  title={`Question ${q.number}`}
                >
                  {q.number}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 ml-2">
            <button
              onClick={onPrev}
              disabled={!hasPrev}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gray-900 text-white flex items-center justify-center hover:bg-gray-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Previous question"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={onNext}
              disabled={!hasNext}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gray-900 text-white flex items-center justify-center hover:bg-gray-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Next question"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
