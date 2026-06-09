'use client';

export default function ExamQuestion({ question, value, onChange, questionRef, isLocked }) {
  const handleChange = (newValue) => {
    if (isLocked) return;
    onChange(question.id, newValue);
  };

  const renderQuestion = () => {
    switch (question.type) {
      case 'fill-blank':
        return (
          <div className="space-y-2">
            {(question.label || question.textBefore) && (
              <label className="block text-sm font-medium text-gray-700">
                {question.textBefore || question.label}
              </label>
            )}
            <div className="flex items-center gap-2 flex-wrap">
              {question.textBefore && (
                <span className="text-sm text-gray-600">{question.textBefore}</span>
              )}
              <input
                type="text"
                value={value || ''}
                onChange={(e) => handleChange(e.target.value)}
                className="w-48 px-3 py-2 border-b-2 border-[#2563EB] bg-blue-50/30 text-sm text-gray-900 font-medium focus:outline-none focus:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Type answer..."
                autoComplete="off"
                disabled={isLocked}
              />
              {question.textAfter && (
                <span className="text-sm text-gray-600">{question.textAfter}</span>
              )}
            </div>
          </div>
        );

      case 'multiple-choice': {
        const selectedIdx = value !== undefined && value !== '' ? Number(value) : -1;
        return (
          <div className="space-y-2.5">
            <p className="text-sm text-gray-700 font-medium">{question.question}</p>
            <div className="space-y-2">
              {question.options.map((option, idx) => (
                  <button
                  key={idx}
                  onClick={() => handleChange(idx)}
                  disabled={isLocked}
                  className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-all ${
                    selectedIdx === idx
                      ? 'border-[#2563EB] bg-blue-50 text-blue-700 font-medium'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                  } disabled:opacity-60 disabled:cursor-not-allowed`}
                >
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border text-xs mr-3 ${
                    selectedIdx === idx ? 'border-[#2563EB] bg-[#2563EB] text-white' : 'border-gray-300'
                  }">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {option}
                </button>
              ))}
            </div>
          </div>
        );
      }

      case 'true-false-not-given': {
        const selectedVal = value !== undefined && value !== '' ? Number(value) : -1;
        return (
          <div className="space-y-2.5">
            <p className="text-sm text-gray-700 font-medium">{question.question}</p>
            <div className="flex flex-wrap gap-2">
              {['True', 'False', 'Not Given'].map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleChange(idx)}
                  disabled={isLocked}
                  className={`px-5 py-2.5 rounded-lg border text-sm font-medium transition-all ${
                    selectedVal === idx
                      ? 'border-[#2563EB] bg-blue-50 text-blue-700'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                  } disabled:opacity-60 disabled:cursor-not-allowed`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        );
      }

      case 'matching':
        return (
          <div className="space-y-2.5">
            <p className="text-sm text-gray-700 font-medium">{question.question}</p>
            <div className="space-y-1.5">
              {question.options.map((opt, idx) => {
                const isSelected = value === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleChange(isSelected ? '' : idx)}
                    disabled={isLocked}
                    className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-all ${
                      isSelected
                        ? 'border-[#2563EB] bg-blue-50 text-blue-700'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                    } disabled:opacity-60 disabled:cursor-not-allowed`}
                  >
                    <span className={`inline-flex items-center justify-center w-5 h-5 rounded text-xs font-medium mr-3 ${
                      isSelected ? 'bg-[#2563EB] text-white' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 'short-answer':
        return (
          <div className="space-y-2">
            <p className="text-sm text-gray-700 font-medium">{question.question}</p>
            <input
              type="text"
              value={value || ''}
              onChange={(e) => handleChange(e.target.value)}
              className="w-full max-w-md px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="Type your answer..."
              autoComplete="off"
              disabled={isLocked}
            />
          </div>
        );

      default:
        return (
          <div className="space-y-2">
            <p className="text-sm text-gray-700 font-medium">{question.question || question.label}</p>
            <input
              type="text"
              value={value || ''}
              onChange={(e) => handleChange(e.target.value)}
              className="w-full max-w-md px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="Type answer..."
              autoComplete="off"
              disabled={isLocked}
            />
          </div>
        );
    }
  };

  return (
    <div
      id={`question-${question.number}`}
      ref={questionRef}
      className="bg-white rounded-xl border border-gray-200 p-5 scroll-mt-20"
      data-question-id={question.id}
    >
      <div className="flex items-start gap-3">
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#2563EB] text-white text-xs font-bold shrink-0">
          {question.number}
        </span>
        <div className="flex-1 min-w-0">
          {renderQuestion()}
        </div>
      </div>
    </div>
  );
}
