'use client';
import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { saveProgress, getProgress } from '@/utils/storage';

const ExamContext = createContext();

const initialState = {
  currentTest: null,
  currentSectionIndex: 0,
  currentQuestionIndex: 0,
  answers: {},
  timeRemaining: 0,
  isExamActive: false,
  isExamSubmitted: false,
  visitedQuestions: new Set(),
  result: null,
};

function examReducer(state, action) {
  switch (action.type) {
    case 'START_EXAM': {
      const { test, savedProgress } = action.payload;
      if (savedProgress) {
        return {
          ...state,
          currentTest: test,
          currentSectionIndex: savedProgress.currentSectionIndex || 0,
          currentQuestionIndex: savedProgress.currentQuestionIndex || 0,
          answers: savedProgress.answers || {},
          timeRemaining: savedProgress.timeRemaining || test.duration * 60,
          isExamActive: true,
          visitedQuestions: new Set(savedProgress.visitedQuestions || []),
        };
      }
      return {
        ...state,
        currentTest: test,
        currentSectionIndex: 0,
        currentQuestionIndex: 0,
        answers: {},
        timeRemaining: test.duration * 60,
        isExamActive: true,
        isExamSubmitted: false,
        visitedQuestions: new Set(),
        result: null,
      };
    }
    case 'SET_ANSWER': {
      const newAnswers = { ...state.answers, [action.payload.questionId]: action.payload.value };
      return { ...state, answers: newAnswers };
    }
    case 'NAVIGATE_QUESTION': {
      const newVisited = new Set(state.visitedQuestions);
      newVisited.add(getCurrentQuestionId(state));
      return { ...state, currentQuestionIndex: action.payload, visitedQuestions: newVisited };
    }
    case 'NAVIGATE_SECTION': {
      return { ...state, currentSectionIndex: action.payload, currentQuestionIndex: 0 };
    }
    case 'SET_TIME': {
      return { ...state, timeRemaining: action.payload };
    }
    case 'SUBMIT_EXAM': {
      return { ...state, isExamActive: false, isExamSubmitted: true, result: action.payload };
    }
    case 'RESTORE_STATE': {
      return { ...state, ...action.payload };
    }
    default:
      return state;
  }
}

function getCurrentQuestionId(state) {
  const section = state.currentTest?.sections[state.currentSectionIndex];
  if (!section) return null;
  const q = section.questions[state.currentQuestionIndex];
  return q?.id;
}

export function ExamProvider({ children }) {
  const [state, dispatch] = useReducer(examReducer, initialState);

  const startExam = useCallback((test, savedProgress = null) => {
    dispatch({ type: 'START_EXAM', payload: { test, savedProgress } });
  }, []);

  const setAnswer = useCallback((questionId, value) => {
    dispatch({ type: 'SET_ANSWER', payload: { questionId, value } });
  }, []);

  const navigateQuestion = useCallback((index) => {
    dispatch({ type: 'NAVIGATE_QUESTION', payload: index });
  }, []);

  const navigateSection = useCallback((index) => {
    dispatch({ type: 'NAVIGATE_SECTION', payload: index });
  }, []);

  const setTime = useCallback((time) => {
    dispatch({ type: 'SET_TIME', payload: time });
  }, []);

  const submitExam = useCallback((result) => {
    dispatch({ type: 'SUBMIT_EXAM', payload: result });
  }, []);

  const getCurrentSection = useCallback(() => {
    return state.currentTest?.sections[state.currentSectionIndex] || null;
  }, [state.currentTest, state.currentSectionIndex]);

  const getCurrentQuestion = useCallback(() => {
    const section = getCurrentSection();
    return section?.questions[state.currentQuestionIndex] || null;
  }, [getCurrentSection, state.currentQuestionIndex]);

  useEffect(() => {
    if (state.isExamActive && state.currentTest) {
      const timer = setInterval(() => {
        setTime((prev) => {
          const newTime = prev - 1;
          if (newTime <= 0) {
            clearInterval(timer);
            return 0;
          }
          return newTime;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [state.isExamActive, state.currentTest]);

  useEffect(() => {
    if (state.isExamActive && state.currentTest) {
      const timeout = setTimeout(() => {
        saveProgress(state.currentTest.id, {
          currentSectionIndex: state.currentSectionIndex,
          currentQuestionIndex: state.currentQuestionIndex,
          answers: state.answers,
          timeRemaining: state.timeRemaining,
          visitedQuestions: [...state.visitedQuestions],
        });
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [state.answers, state.currentSectionIndex, state.currentQuestionIndex, state.timeRemaining, state.isExamActive, state.currentTest, state.visitedQuestions]);

  const value = {
    ...state,
    startExam,
    setAnswer,
    navigateQuestion,
    navigateSection,
    setTime,
    submitExam,
    getCurrentSection,
    getCurrentQuestion,
  };

  return <ExamContext.Provider value={value}>{children}</ExamContext.Provider>;
}

export function useExam() {
  const context = useContext(ExamContext);
  if (!context) {
    throw new Error('useExam must be used within an ExamProvider');
  }
  return context;
}
