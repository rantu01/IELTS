'use client';
import { useState, useEffect, useCallback } from 'react';
import { useExam } from '@/context/ExamContext';

export default function EssayEditor({ question, wordLimit }) {
  const { answers, setAnswer } = useExam();
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);

  const text = answers[question.id] || '';

  const countWords = useCallback((str) => {
    const trimmed = str.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }, []);

  useEffect(() => {
    setWordCount(countWords(text));
    setCharCount(text.length);
  }, [text, countWords]);

  const handleChange = (e) => {
    setAnswer(question.id, e.target.value);
  };

  const progressPercent = wordLimit ? Math.min(100, (wordCount / wordLimit) * 100) : 0;
  const isMet = wordCount >= wordLimit;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-3">
          <span className={`font-medium ${isMet ? 'text-success' : 'text-text-secondary'}`}>
            Words: {wordCount}
            {wordLimit && <span className="text-text-secondary"> / {wordLimit}</span>}
          </span>
          <span className="text-text-secondary">Chars: {charCount}</span>
        </div>
        {wordLimit && (
          <span className={`text-xs font-medium ${isMet ? 'text-success' : 'text-text-secondary'}`}>
            {isMet ? 'Minimum met ✓' : `${wordLimit - wordCount} more words needed`}
          </span>
        )}
      </div>

      {wordLimit && (
        <div className="w-full h-1.5 bg-surface rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${isMet ? 'bg-success' : 'bg-primary'}`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}

      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Start writing your essay here..."
        rows={12}
        className="w-full px-4 py-3 rounded-xl border border-border text-sm leading-relaxed focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-y min-h-[250px]"
      />
    </div>
  );
}
