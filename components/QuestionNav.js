'use client';
import { useMemo } from 'react';

export default function QuestionNav({ parts, answers, visitedQuestions, currentPart, onPartChange, onQuestionClick }) {
  const allQuestions = useMemo(() => {
    const result = [];
    parts.forEach(part => {
      part.questions.forEach(q => {
        result.push({ ...q, partNumber: part.number, partId: part.id });
      });
    });
    return result;
  }, [parts]);

  const getQuestionState = (qId) => {
    if (answers[qId] !== undefined && answers[qId] !== null && answers[qId] !== '') return 'answered';
    if (visitedQuestions.has(qId)) return 'visited';
    return 'not-visited';
  };

  const stateStyles = {
    answered: 'bg-emerald-500 text-white border-emerald-500',
    visited: 'bg-blue-50 text-blue-700 border-blue-300',
    'not-visited': 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
  };

  const grouped = useMemo(() => {
    const map = {};
    parts.forEach(p => { map[p.number] = []; });
    allQuestions.forEach(q => {
      if (map[q.partNumber]) map[q.partNumber].push(q);
    });
    return map;
  }, [parts, allQuestions]);

  return (
    <div className="bg-white border-t border-gray-200">
      <div className="max-w-full mx-auto">
        <div className="flex items-center border-b border-gray-100">
          {parts.map(part => (
            <button
              key={part.id}
              onClick={() => onPartChange(part.number)}
              className={`px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-medium transition-colors border-b-2 ${
                currentPart === part.number
                  ? 'border-[#2563EB] text-[#2563EB]'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Part {part.number}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-1.5 p-3 sm:p-4 min-w-max">
            {allQuestions.map(q => {
              const state = getQuestionState(q.id);
              const isCurrentPart = q.partNumber === currentPart;
              return (
                <button
                  key={q.id}
                  onClick={() => {
                    if (!isCurrentPart) onPartChange(q.partNumber);
                    onQuestionClick(q.number);
                  }}
                  className={`w-9 h-9 rounded-lg text-xs font-medium border transition-all flex items-center justify-center ${
                    stateStyles[state]
                  } ${!isCurrentPart ? 'opacity-40' : ''}`}
                  title={`Question ${q.number}`}
                >
                  {q.number}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
