'use client';
import { useState, useEffect, useRef, useCallback } from 'react';

const STORAGE_KEY = 'ielts-exam-timer';

export default function useExamTimer(testId, totalMinutes, onTimeUp) {
  const initialSeconds = totalMinutes * 60;
  const [timeRemaining, setTimeRemaining] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const onTimeUpRef = useRef(onTimeUp);
  const hasFiredRef = useRef(false);

  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  useEffect(() => {
    if (!testId) return;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        if (data.testId === testId && data.timeRemaining > 0 && data.timeRemaining <= initialSeconds) {
          setTimeRemaining(data.timeRemaining);
        }
      }
    } catch (e) {}
    setIsRunning(true);
  }, [testId, initialSeconds]);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 0) return prev;
        const next = prev - 1;
        if (next <= 0) {
          clearInterval(interval);
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  useEffect(() => {
    if (!testId || !isRunning) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ testId, timeRemaining }));
    } catch (e) {}
  }, [testId, timeRemaining, isRunning]);

  useEffect(() => {
    if (timeRemaining <= 0 && isRunning && !hasFiredRef.current) {
      hasFiredRef.current = true;
      setIsRunning(false);
      onTimeUpRef.current?.();
    }
  }, [timeRemaining, isRunning]);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} remaining`;

  const isWarning = timeRemaining <= 300 && timeRemaining > 60;
  const isCritical = timeRemaining <= 60;

  const clearTimer = useCallback(() => {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    setIsRunning(false);
    setTimeRemaining(0);
  }, []);

  return {
    timeRemaining,
    formattedTime,
    isWarning,
    isCritical,
    minutes,
    seconds,
    clearTimer
  };
}
