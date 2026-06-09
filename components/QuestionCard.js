'use client';
import { useExam } from '@/context/ExamContext';

export default function QuestionCard({ question, questionNumber }) {
  const { answers, setAnswer } = useExam();

  if (!question) return null;

  const handleAnswer = (value) => {
    setAnswer(question.id, value);
  };

  const renderQuestionContent = () => {
    switch (question.type) {
      case 'multiple-choice':
        return (
          <div className="space-y-2.5">
            {question.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all ${
                  answers[question.id] === idx
                    ? 'border-primary bg-primary-light text-primary'
                    : 'border-border bg-white hover:border-primary hover:bg-surface text-text'
                }`}
              >
                <span className="font-medium mr-2">{String.fromCharCode(65 + idx)}.</span>
                {option}
              </button>
            ))}
          </div>
        );

      case 'true-false-not-given':
        return (
          <div className="space-y-2.5">
            {['True', 'False', 'Not Given'].map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all ${
                  answers[question.id] === idx
                    ? 'border-primary bg-primary-light text-primary'
                    : 'border-border bg-white hover:border-primary hover:bg-surface text-text'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        );

      case 'fill-blank':
        return (
          <div>
            <input
              type="text"
              value={answers[question.id] || ''}
              onChange={(e) => handleAnswer(e.target.value)}
              placeholder="Type your answer here..."
              className="w-full px-4 py-3 rounded-xl border border-border text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
            />
          </div>
        );

      case 'short-answer':
        return (
          <div>
            <textarea
              value={answers[question.id] || ''}
              onChange={(e) => handleAnswer(e.target.value)}
              placeholder="Type your answer here..."
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-border text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
            />
          </div>
        );

      default:
        return (
          <div>
            <textarea
              value={answers[question.id] || ''}
              onChange={(e) => handleAnswer(e.target.value)}
              placeholder="Type your answer here..."
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-border text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
            />
          </div>
        );
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-white text-sm font-semibold shrink-0">
          {questionNumber}
        </span>
        <div className="flex-1">
          <p className="text-text text-sm leading-relaxed">{question.question}</p>
        </div>
      </div>
      {renderQuestionContent()}
    </div>
  );
}
