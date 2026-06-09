'use client';
import { useState, useEffect, useRef, useCallback } from 'react';

export default function ListeningTimer({ totalMinutes, onTimeUp, isRunning }) {
  const [timeRemaining, setTimeRemaining] = useState(totalMinutes * 60);
  const [hasStarted, setHasStarted] = useState(false);
  const intervalRef = useRef(null);

  const formattedTime = useCallback(() => {
    const mins = Math.floor(timeRemaining / 60);
    const secs = timeRemaining % 60;
    return `${mins}:${String(secs).padStart(2, '0')}`;
  }, [timeRemaining]);

  const isCritical = timeRemaining <= 60;

  useEffect(() => {
    if (!isRunning || !hasStarted) return;
    intervalRef.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          onTimeUp?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [isRunning, hasStarted, onTimeUp]);

  const startTimer = useCallback(() => {
    setHasStarted(true);
  }, []);

  const resetTimer = useCallback(() => {
    clearInterval(intervalRef.current);
    setTimeRemaining(totalMinutes * 60);
    setHasStarted(false);
  }, [totalMinutes]);

  return (
    <div className="flex items-center gap-2">
      <div
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-all ${
          isCritical
            ? 'bg-red-50 border-red-300 text-red-600 animate-pulse'
            : 'bg-gray-50 border-gray-200 text-gray-700'
        }`}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className="font-medium tabular-nums">{formattedTime()} remaining</span>
      </div>
      {!hasStarted && (
        <button
          onClick={startTimer}
          className="text-xs text-blue-600 hover:text-blue-700 font-medium underline"
        >
          Start
        </button>
      )}
    </div>
  );
}
