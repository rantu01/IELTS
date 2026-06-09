'use client';
import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { listeningMockTest } from '@/data/listeningMockTest';
import ListeningHeader from '@/components/listening/ListeningHeader';
import ListeningAudioPlayer from '@/components/listening/ListeningAudioPlayer';
import ListeningQuestionArea from '@/components/listening/ListeningQuestionArea';
import ListeningBottomNav from '@/components/listening/ListeningBottomNav';

export default function ListeningMockTestPage() {
  const router = useRouter();
  const test = listeningMockTest;
  const questions = test.questions;
  const totalMinutes = test.totalDuration;
  const isMockEnv = test.isMockTestEnvironment;

  const [mounted, setMounted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [visitedQuestions, setVisitedQuestions] = useState(new Set());
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [contrast, setContrast] = useState('default');
  const [textSize, setTextSize] = useState('medium');
  const [highlights, setHighlights] = useState([]);
  const [notes, setNotes] = useState([]);
  const [timeRemaining, setTimeRemaining] = useState(totalMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const timerRef = useRef(null);
  const questionAreaRef = useRef(null);

  const isCritical = timeRemaining <= 60;

  const formattedTime = useMemo(() => {
    const mins = Math.floor(timeRemaining / 60);
    const secs = timeRemaining % 60;
    if (secs === 0) {
      return `${mins} minute${mins !== 1 ? 's' : ''} remaining`;
    }
    return `${mins}:${String(secs).padStart(2, '0')} remaining`;
  }, [timeRemaining]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    timerRef.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [timerRunning]);

  useEffect(() => {
    if (timeRemaining === 0 && timerRunning) {
      setTimerRunning(false);
      if (!isMockEnv) {
        handleSubmit();
      }
    }
  }, [timeRemaining, timerRunning, isMockEnv]);

  const handleAudioPlayState = useCallback((playing) => {
    setIsAudioPlaying(playing);
    if (playing) {
      setTimerRunning(true);
    }
  }, []);

  const handleAnswer = useCallback((questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    setVisitedQuestions(prev => {
      const next = new Set(prev);
      next.add(questionId);
      return next;
    });
  }, []);

  const handleQuestionClick = useCallback((index) => {
    setCurrentQuestionIndex(index);
    setVisitedQuestions(prev => {
      const next = new Set(prev);
      next.add(questions[index]?.id);
      return next;
    });
  }, [questions]);

  const handlePrev = useCallback(() => {
    setCurrentQuestionIndex(prev => Math.max(0, prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setCurrentQuestionIndex(prev => Math.min(questions.length - 1, prev + 1));
  }, [questions.length]);

  const handleNextSection = useCallback(() => {
    const firstUnanswered = questions.findIndex(q => !answers[q.id]);
    if (firstUnanswered !== -1) {
      setCurrentQuestionIndex(firstUnanswered);
    }
  }, [questions, answers]);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullScreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullScreen(false);
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullScreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext]);

  const handleHighlight = useCallback((hl) => {
    setHighlights(prev => [...prev, hl]);
  }, []);

  const handleRemoveHighlight = useCallback((key) => {
    setHighlights(prev => prev.filter(h => h.key !== key));
  }, []);

  const handleNote = useCallback((note) => {
    setNotes(prev => [...prev, note]);
  }, []);

  const handleSubmit = useCallback(() => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setTimerRunning(false);
    clearInterval(timerRef.current);

    const resultData = {
      id: `result-listening-${Date.now()}`,
      testId: test.id,
      testTitle: test.title,
      testType: test.type,
      answers,
      questions,
      totalQuestions: questions.length,
      completedAt: new Date().toISOString(),
      timeSpent: totalMinutes * 60 - timeRemaining,
    };

    try {
      const all = JSON.parse(localStorage.getItem('ielts-exam-results') || '[]');
      all.push(resultData);
      localStorage.setItem('ielts-exam-results', JSON.stringify(all));
    } catch (e) {}

    router.push(`/result/${resultData.id}`);
  }, [isSubmitting, answers, questions, test, totalMinutes, timeRemaining, router]);

  const answeredCount = Object.keys(answers).length;
  const hasPrev = currentQuestionIndex > 0;
  const hasNext = currentQuestionIndex < questions.length - 1;

  const contrastClasses = useMemo(() => {
    if (contrast === 'high-contrast') {
      return 'bg-gray-950 text-gray-100';
    }
    if (contrast === 'pastel') {
      return 'bg-amber-50 text-gray-800';
    }
    return 'bg-white text-gray-900';
  }, [contrast]);

  const textSizeRoot = textSize === 'large' ? 'text-[17px]' : textSize === 'small' ? 'text-[13px]' : 'text-[15px]';

  if (!mounted) return null;

  return (
    <div className={`h-screen flex flex-col overflow-hidden ${contrastClasses} ${textSizeRoot}`}>
      <ListeningHeader
        testTitle={test.title}
        formattedTime={formattedTime}
        isCritical={isCritical}
        isAudioPlaying={isAudioPlaying}
        isFullScreen={isFullScreen}
        contrast={contrast}
        textSize={textSize}
        onToggleFullscreen={handleToggleFullscreen}
        onContrastChange={setContrast}
        onTextSizeChange={setTextSize}
        onNextSection={handleNextSection}
        hasNextSection={false}
        answers={answers}
        totalQuestions={questions.length}
        notes={notes}
      />

      <div className="flex-1 flex min-h-0">
        <div className="w-[65%] xl:w-[70%] border-r border-gray-200 overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto">
            <ListeningAudioPlayer
              audioUrl={test.audioUrl}
              onPlayStateChange={handleAudioPlayState}
            />
            <div className="p-4 sm:p-6 lg:p-8">
              <ListeningQuestionArea
                part={test.parts[3]}
                answers={answers}
                onAnswer={handleAnswer}
                highlights={highlights}
                onHighlight={handleHighlight}
                onRemoveHighlight={handleRemoveHighlight}
                notes={notes}
                onNote={handleNote}
                contrast={contrast}
                textSize={textSize}
              />
            </div>
          </div>
        </div>

        <div className="hidden lg:flex w-[35%] xl:w-[30%] flex-col">
          <div className="bg-gray-50 border-b border-gray-200 px-5 py-3">
            <h3 className="text-sm font-semibold text-gray-700">Question Progress</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Answered</span>
                <span className="font-semibold text-gray-900">{answeredCount}/{questions.length}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(answeredCount / questions.length) * 100}%` }}
                />
              </div>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {questions.map((q, idx) => {
                  const isAnswered = answers[q.id] !== undefined && answers[q.id] !== '';
                  const isVisited = visitedQuestions.has(q.id);
                  const isActive = idx === currentQuestionIndex;
                  return (
                    <button
                      key={q.id}
                      onClick={() => handleQuestionClick(idx)}
                      className={`w-9 h-9 rounded-lg text-xs font-medium border transition-all flex items-center justify-center ${
                        isActive
                          ? 'ring-2 ring-blue-400 ring-offset-1 border-blue-400 bg-blue-50 text-blue-700'
                          : isAnswered
                          ? 'bg-emerald-500 text-white border-emerald-500'
                          : isVisited
                          ? 'bg-blue-50 text-blue-700 border-blue-300'
                          : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      {q.number}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          {isMockEnv && (
            <div className="border-t border-gray-200 p-4">
              <button
                onClick={() => setShowSubmitModal(true)}
                disabled={isSubmitting}
                className="w-full px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Test'}
              </button>
            </div>
          )}
        </div>
      </div>

      <ListeningBottomNav
        parts={test.parts}
        currentQuestionIndex={currentQuestionIndex}
        questions={questions}
        answers={answers}
        visitedQuestions={visitedQuestions}
        onQuestionClick={handleQuestionClick}
        onPrev={handlePrev}
        onNext={handleNext}
        hasPrev={hasPrev}
        hasNext={hasNext}
      />

      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30">
          <div className="bg-white rounded-xl border border-gray-200 p-6 w-full max-w-md shadow-xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Submit Test?</h3>
            <p className="text-sm text-gray-500 mb-2">
              You have answered <span className="font-medium text-gray-900">{answeredCount}</span> of{' '}
              <span className="font-medium text-gray-900">{questions.length}</span> questions.
            </p>
            <p className="text-sm text-gray-500 mb-5">Once submitted, you cannot change your answers.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
              >
                Continue Test
              </button>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-1 px-4 py-2.5 bg-red-500 text-white text-sm font-medium rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
