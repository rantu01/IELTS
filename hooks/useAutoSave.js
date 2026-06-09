'use client';
import { useEffect, useRef } from 'react';

const SAVE_KEY = 'ielts-exam-progress';

export default function useAutoSave(testId, data) {
  const dataRef = useRef(data);
  dataRef.current = data;

  useEffect(() => {
    if (!testId) return;
    const interval = setInterval(() => {
      try {
        const all = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
        all[testId] = { ...dataRef.current, lastSaved: Date.now() };
        localStorage.setItem(SAVE_KEY, JSON.stringify(all));
      } catch (e) {}
    }, 3000);
    return () => clearInterval(interval);
  }, [testId]);
}

export function loadSavedProgress(testId) {
  if (!testId) return null;
  try {
    const all = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
    return all[testId] || null;
  } catch (e) {
    return null;
  }
}

export function clearSavedProgress(testId) {
  if (!testId) return;
  try {
    const all = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
    delete all[testId];
    localStorage.setItem(SAVE_KEY, JSON.stringify(all));
  } catch (e) {}
}

export function getExamStorageKey(testId) {
  return `${SAVE_KEY}.${testId}`;
}
