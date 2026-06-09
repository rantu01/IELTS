'use client';
import { useEffect, useRef } from 'react';
import { useExam } from '@/context/ExamContext';

export default function Timer({ onTimeUp }) {
  const { timeRemaining, setTime, isExamActive } = useExam();
  const onTimeUpRef = useRef(onTimeUp);

  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  useEffect(() => {
    if (!isExamActive || !onTimeUpRef.current) return;
    if (timeRemaining <= 0) {
      onTimeUpRef.current();
    }
  }, [timeRemaining, isExamActive]);

  const hours = Math.floor(timeRemaining / 3600);
  const minutes = Math.floor((timeRemaining % 3600) / 60);
  const seconds = timeRemaining % 60;

  const formatTime = (num) => String(num).padStart(2, '0');

  const isWarning = timeRemaining < 300;
  const isCritical = timeRemaining < 60;

  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-mono font-medium transition-colors ${
      isCritical ? 'bg-red-50 border-red-200 text-red-600' :
      isWarning ? 'bg-amber-50 border-amber-200 text-amber-600' :
      'bg-surface border-border text-text'
    }`}>
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span>{formatTime(hours)}:{formatTime(minutes)}:{formatTime(seconds)}</span>
    </div>
  );
}
