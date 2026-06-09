'use client';

export default function QuestionPalette({ parts, answers, visitedQuestions, currentPart, onPartChange, onQuestionClick, onClose }) {
  const getState = (qId) => {
    if (answers[qId] !== undefined && answers[qId] !== null && answers[qId] !== '') return 'answered';
    if (visitedQuestions.has(qId)) return 'visited';
    return 'not-visited';
  };

  const stateColors = {
    answered: 'bg-emerald-500 text-white',
    visited: 'bg-blue-100 text-blue-700 border-blue-300',
    'not-visited': 'bg-white text-gray-500 border-gray-200'
  };

  const stateLabels = {
    answered: 'Answered',
    visited: 'Visited',
    'not-visited': 'Not Visited'
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900 text-sm">Question Palette</h3>
        {onClose && (
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded transition-colors">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      <div className="flex items-center gap-3 mb-4 text-xs text-gray-500">
        {Object.entries(stateLabels).map(([key, label]) => (
          <div key={key} className="flex items-center gap-1.5">
            <div className={`w-3 h-3 rounded border ${key === 'answered' ? 'bg-emerald-500 border-emerald-500' : key === 'visited' ? 'bg-blue-100 border-blue-300' : 'bg-white border-gray-200'}`} />
            <span>{label}</span>
          </div>
        ))}
      </div>

      <div className="max-h-[calc(100vh-300px)] overflow-y-auto scrollbar-hide space-y-4">
        {parts.map(part => (
          <div key={part.id}>
            <button
              onClick={() => onPartChange(part.number)}
              className={`text-xs font-medium mb-2 transition-colors ${
                currentPart === part.number ? 'text-[#2563EB]' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Part {part.number} (Q{part.questions[0]?.number}-{part.questions[part.questions.length - 1]?.number})
            </button>
            <div className="grid grid-cols-5 gap-1.5">
              {part.questions.map(q => {
                const state = getState(q.id);
                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      onPartChange(part.number);
                      onQuestionClick(q.number);
                    }}
                    className={`w-full aspect-square flex items-center justify-center text-xs font-medium rounded-lg border transition-all ${stateColors[state]}`}
                    title={`Q${q.number}: ${stateLabels[state]}`}
                  >
                    {q.number}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
