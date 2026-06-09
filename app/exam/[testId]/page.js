'use client';
import { use, useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { listeningTest1 } from '@/data/listeningTest';
import { getTestById as getOldTestById, convertToParts } from '@/data/tests';
import useExamTimer from '@/hooks/useExamTimer';
import useAutoSave, { loadSavedProgress, clearSavedProgress } from '@/hooks/useAutoSave';
import ListeningHeader from '@/components/listening/ListeningHeader';
import InstructionBar from '@/components/InstructionBar';
import LeftPanel from '@/components/LeftPanel';
import BackgroundAudio from '@/components/exam/BackgroundAudio';
import ExamQuestion from '@/components/ExamQuestion';
import ExamBottomNav from '@/components/exam/ExamBottomNav';
import HighlightNoteWrapper from '@/components/exam/HighlightNoteWrapper';
import NoteModal from '@/components/listening/NoteModal';
import AllNotesModal from '@/components/exam/AllNotesModal';

export default function ExamPage({ params }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  const test = useMemo(() => {
    if (resolvedParams.testId === listeningTest1.id) return listeningTest1;
    const old = getOldTestById(resolvedParams.testId);
    return old ? convertToParts(old) : null;
  }, [resolvedParams.testId]);

  const [answers, setAnswers] = useState({});
  const [visitedQuestions, setVisitedQuestions] = useState(new Set());
  const [currentPart, setCurrentPart] = useState(1);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [contrast, setContrast] = useState('default');
  const [textSize, setTextSize] = useState('medium');
  const [highlights, setHighlights] = useState([]);
  const [notes, setNotes] = useState([]);
  const [isLocked, setIsLocked] = useState(false);
  const [showTimeUpModal, setShowTimeUpModal] = useState(false);
  const [showNoteModal, setShowNoteModal] = useState(null);
  const [showAllNotes, setShowAllNotes] = useState(false);
  const hasRestored = useRef(false);
  const questionRefs = useRef({});
  const rightPanelRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onChange = () => setIsFullScreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  useEffect(() => {
    if (!test || hasRestored.current) return;
    hasRestored.current = true;
    const saved = loadSavedProgress(test.id);
    if (saved) {
      if (saved.answers) setAnswers(saved.answers);
      if (saved.visitedQuestions) setVisitedQuestions(new Set(saved.visitedQuestions));
      if (saved.currentPart) setCurrentPart(saved.currentPart);
      if (saved.highlights) setHighlights(saved.highlights);
      if (saved.notes) setNotes(saved.notes);
    }
  }, [test]);

  const saveData = useMemo(() => ({
    answers,
    visitedQuestions: [...visitedQuestions],
    currentPart,
    currentQuestionIndex,
    highlights,
    notes,
  }), [answers, visitedQuestions, currentPart, currentQuestionIndex, highlights, notes]);

  useAutoSave(test?.id, saveData);

  const handleTimeUp = useCallback(() => {
    setIsLocked(true);
    setShowTimeUpModal(true);
  }, []);

  const { timeRemaining, formattedTime, isWarning, isCritical, clearTimer } = useExamTimer(
    test?.id,
    test?.duration || 40,
    handleTimeUp
  );

  const allParts = useMemo(() => {
    if (!test) return [];
    return test.parts || [];
  }, [test]);

  const currentQuestions = useMemo(() => {
    const part = allParts.find(p => p.number === currentPart);
    return part ? part.questions : [];
  }, [allParts, currentPart]);

  const currentPartData = useMemo(() => {
    return allParts.find(p => p.number === currentPart) || null;
  }, [allParts, currentPart]);

  const isListening = test?.type === 'listening';

  useEffect(() => {
    setCurrentQuestionIndex(0);
  }, [currentPart]);

  useEffect(() => {
    if (isLocked) return;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentQuestionIndex(prev => Math.max(0, prev - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentQuestionIndex(prev => Math.min(currentQuestions.length - 1, prev + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLocked, currentQuestions.length]);

  useEffect(() => {
    if (highlights.length === 0) return;
    const timeout = setTimeout(() => {
      highlights.forEach(hl => {
        const qEl = document.querySelector(`[data-question-id="${hl.questionId}"]`);
        if (!qEl) return;
        if (qEl.querySelector(`mark[data-hl-key="${hl.key}"]`)) return;
        const walker = document.createTreeWalker(qEl, NodeFilter.SHOW_TEXT);
        const textNodes = [];
        while (walker.nextNode()) textNodes.push(walker.currentNode);
        textNodes.forEach(node => {
          const parent = node.parentElement;
          if (parent?.tagName === 'MARK' || parent?.closest('mark')) return;
          const idx = node.textContent.indexOf(hl.text);
          if (idx === -1) return;
          const range = document.createRange();
          range.setStart(node, idx);
          range.setEnd(node, idx + hl.text.length);
          const mark = document.createElement('mark');
          mark.className = 'bg-yellow-200 rounded-sm px-0.5 cursor-pointer hover:bg-yellow-300 transition-colors';
          mark.dataset.hlKey = hl.key;
          mark.addEventListener('click', (e) => {
            e.stopPropagation();
            const parentEl = mark.parentNode;
            while (mark.firstChild) parentEl.insertBefore(mark.firstChild, mark);
            parentEl.removeChild(mark);
            setHighlights(prev => prev.filter(h => h.key !== hl.key));
          });
          try { range.surroundContents(mark); } catch (e) {}
        });
      });
    }, 50);
    return () => clearTimeout(timeout);
  }, [currentPart, highlights]);

  const handleAnswer = useCallback((questionId, value) => {
    if (isLocked) return;
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    setVisitedQuestions(prev => {
      const next = new Set(prev);
      next.add(questionId);
      return next;
    });
  }, [isLocked]);

  const handleQuestionClick = useCallback((index) => {
    if (isLocked) return;
    setCurrentQuestionIndex(index);
    const q = currentQuestions[index];
    if (q) {
      setVisitedQuestions(prev => {
        const next = new Set(prev);
        next.add(q.id);
        return next;
      });
    }
  }, [currentQuestions, isLocked]);

  const handlePartChange = useCallback((partNumber) => {
    if (isLocked) return;
    setCurrentPart(partNumber);
    setCurrentQuestionIndex(0);
  }, [isLocked]);

  const handlePrev = useCallback(() => {
    if (isLocked) return;
    setCurrentQuestionIndex(prev => Math.max(0, prev - 1));
  }, [isLocked]);

  const handleNext = useCallback(() => {
    if (isLocked) return;
    setCurrentQuestionIndex(prev => Math.min(currentQuestions.length - 1, prev + 1));
  }, [currentQuestions.length, isLocked]);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  const handleSubmit = useCallback(() => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    clearTimer();
    clearSavedProgress(test?.id);
    setIsLocked(true);

    const resultData = {
      id: `result-${test?.id}-${Date.now()}`,
      testId: test?.id,
      testTitle: test?.title,
      testType: test?.type,
      answers,
      parts: test?.parts,
      totalQuestions: test?.totalQuestions,
      completedAt: new Date().toISOString(),
      timeRemaining,
      highlights,
      notes,
    };

    try {
      const all = JSON.parse(localStorage.getItem('ielts-exam-results') || '[]');
      all.push(resultData);
      localStorage.setItem('ielts-exam-results', JSON.stringify(all));
    } catch (e) {}

    router.push(`/result/${resultData.id}`);
  }, [isSubmitting, test, answers, router, clearTimer, timeRemaining, highlights, notes]);

  const handleHighlight = useCallback((hl) => {
    if (isLocked) return;
    setHighlights(prev => [...prev, hl]);
  }, [isLocked]);

  const handleRemoveHighlight = useCallback((key) => {
    setHighlights(prev => prev.filter(h => h.key !== key));
  }, []);

  const handleNote = useCallback((note) => {
    if (isLocked) return;
    setNotes(prev => [...prev, note]);
  }, [isLocked]);

  const handleEditNote = useCallback((noteId, newText) => {
    setNotes(prev => prev.map(n => n.id === noteId ? { ...n, note: newText } : n));
  }, []);

  const handleDeleteNote = useCallback((noteId) => {
    setNotes(prev => prev.filter(n => n.id !== noteId));
  }, []);

  const allQuestions = useMemo(() => {
    return allParts.flatMap(p => p.questions || []);
  }, [allParts]);

  const hasPrev = currentQuestionIndex > 0;
  const hasNext = currentQuestionIndex < currentQuestions.length - 1;
  const answeredCount = Object.keys(answers).length;
  const totalQuestions = test?.totalQuestions || 0;

  if (!mounted) return null;

  if (!test) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Test Not Found</h1>
          <p className="text-gray-500 mb-6">The exam you are looking for does not exist.</p>
          <a href="/tests" className="inline-flex items-center px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
            Browse Tests
          </a>
        </div>
      </div>
    );
  }

  const contrastBg = contrast === 'high-contrast'
    ? 'bg-gray-950 text-gray-100'
    : contrast === 'pastel'
    ? 'bg-amber-50 text-gray-800'
    : 'bg-white text-gray-900';

  const textSizeRoot = textSize === 'large'
    ? 'text-[17px]'
    : textSize === 'small'
    ? 'text-[13px]'
    : 'text-[15px]';

  return (
    <div className={`h-screen flex flex-col overflow-hidden ${contrastBg} ${textSizeRoot}`}>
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
        onNextSection={() => handlePartChange(Math.min(currentPart + 1, allParts.length))}
        hasNextSection={currentPart < allParts.length}
        answers={answers}
        totalQuestions={totalQuestions}
        notes={notes}
        onNotesClick={() => setShowAllNotes(true)}
      />

      <InstructionBar
        partNumber={currentPart}
        title={currentPartData?.title || ''}
        instructions={currentPartData?.instructions || ''}
      />

      <BackgroundAudio src={isListening ? '/tset.mp3' : null} onPlayStateChange={setIsAudioPlaying} />

      <div className="flex-1 flex min-h-0 flex-col lg:flex-row">
        <div className="flex-1 lg:w-[65%] xl:w-[70%] lg:border-r border-gray-200 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {isListening && (
            <div className="mb-6">
              <LeftPanel part={currentPartData} testType={test.type} />
            </div>
          )}

          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-gray-400 font-medium">
                Questions {currentQuestions[0]?.number}–{currentQuestions[currentQuestions.length - 1]?.number}
              </span>
              <span className="text-xs text-gray-400">
                {answeredCount}/{totalQuestions} answered
              </span>
            </div>

            {isLocked && (
              <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm font-medium text-red-700">
                  ⏱ Time has ended. The test has been submitted and answers are locked.
                </p>
              </div>
            )}

            <div className="space-y-4">
              {currentQuestions.map((q, idx) => {
                const questionHighlights = highlights.filter(h => h.questionId === q.id);
                const questionNotes = notes.filter(n => n.questionId === q.id);
                const hasNotes = questionNotes.length > 0;

                return (
                  <HighlightNoteWrapper
                    key={q.id}
                    questionId={q.id}
                    questionNumber={q.number}
                    highlights={highlights}
                    onHighlight={handleHighlight}
                    onRemoveHighlight={handleRemoveHighlight}
                    notes={notes}
                    onNote={handleNote}
                    isLocked={isLocked}
                  >
                    <div id={`question-${q.number}`}>
                      <ExamQuestion
                        question={q}
                        value={answers[q.id]}
                        onChange={handleAnswer}
                        questionRef={(el) => { if (el) questionRefs.current[q.id] = el; }}
                        isLocked={isLocked}
                      />
                      {hasNotes && (
                        <div className="ml-10 -mt-2 mb-3">
                          {questionNotes.map(n => (
                            <NoteBadgeInline
                              key={n.id}
                              note={n}
                              onEdit={(newText) => {
                                setNotes(prev =>
                                  prev.map(pn => pn.id === n.id ? { ...pn, note: newText } : pn)
                                );
                              }}
                              onDelete={() => {
                                setNotes(prev => prev.filter(pn => pn.id !== n.id));
                              }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </HighlightNoteWrapper>
                );
              })}
            </div>

            {currentQuestions.length === 0 && (
              <div className="flex items-center justify-center h-40 text-gray-400 text-sm">
                No questions for this part.
              </div>
            )}

            <div className="pt-4 pb-6 flex gap-3">
              {!isLocked && (
                <button
                  onClick={() => setShowSubmitModal(true)}
                  className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Submit Test
                </button>
              )}
              {currentPart < allParts.length && (
                <button
                  onClick={() => handlePartChange(currentPart + 1)}
                  disabled={isLocked}
                  className="px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next Part
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex-1 lg:w-[35%] xl:w-[30%] flex flex-col min-w-0 md:block hidden">
          <div className="hidden lg:block bg-gray-50 border-b border-gray-200 px-5 py-3">
            <h3 className="text-sm font-semibold text-gray-700">Question Progress</h3>
          </div>
          <div
            ref={rightPanelRef}
            className="hidden lg:block flex-1 overflow-y-auto p-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Answered</span>
                <span className="font-semibold text-gray-900">{answeredCount}/{totalQuestions}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0}%` }}
                />
              </div>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {allParts.map(part => (
                  <div key={part.id || part.number} className="w-full">
                    <button
                      onClick={() => handlePartChange(part.number)}
                      className={`text-xs font-medium mb-1.5 transition-colors ${
                        currentPart === part.number ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      Part {part.number}
                    </button>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {part.questions.map(q => {
                        const isAnswered = answers[q.id] !== undefined && answers[q.id] !== '';
                        const isVisited = visitedQuestions.has(q.id);
                        const isActive = q.id === currentQuestions[currentQuestionIndex]?.id;
                        return (
                          <button
                            key={q.id}
                            onClick={() => {
                              handlePartChange(part.number);
                              const idx = part.questions.findIndex(pq => pq.id === q.id);
                              if (idx !== -1) handleQuestionClick(idx);
                            }}
                            className={`w-7 h-7 rounded text-xs font-medium border transition-all flex items-center justify-center ${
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
                ))}
              </div>
            </div>
          </div>

          <div className="hidden lg:block border-t border-gray-200 p-4 space-y-2">
            {!isLocked && (
              <button
                onClick={() => setShowSubmitModal(true)}
                disabled={isSubmitting}
                className="w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Test'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile question palette toggle */}
      <button
        onClick={() => setPaletteOpen(true)}
        className="lg:hidden fixed right-3 bottom-20 z-30 w-10 h-10 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
        aria-label="Show all questions"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h8m-8 6h16" />
        </svg>
      </button>

      {/* Mobile question palette overlay */}
      {paletteOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setPaletteOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-xl max-h-[60vh] overflow-y-auto p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900">All Questions</h3>
              <button onClick={() => setPaletteOpen(false)} className="p-1 rounded-lg hover:bg-gray-100 text-gray-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {allParts.map(part => (
                <div key={part.id || part.number} className="w-full mb-2">
                  <span className="text-xs font-medium text-gray-500 mb-1.5 block">Part {part.number}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {part.questions.map(q => {
                      const isAnswered = answers[q.id] !== undefined && answers[q.id] !== '';
                      const isVisited = visitedQuestions.has(q.id);
                      const isActive = q.id === currentQuestions[currentQuestionIndex]?.id;
                      return (
                        <button
                          key={q.id}
                          onClick={() => {
                            handlePartChange(part.number);
                            const idx = part.questions.findIndex(pq => pq.id === q.id);
                            if (idx !== -1) handleQuestionClick(idx);
                            setPaletteOpen(false);
                          }}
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
              ))}
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-emerald-500" /> Answered</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-100 border border-blue-300" /> Visited</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-white border border-gray-200" /> Unseen</span>
            </div>
            <div className="flex gap-2">
              {!isLocked && (
                <button
                  onClick={() => { setPaletteOpen(false); setShowSubmitModal(true); }}
                  className="flex-1 px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Submit Test
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <ExamBottomNav
        parts={allParts}
        currentPart={currentPart}
        onPartChange={handlePartChange}
        questions={currentQuestions}
        currentQuestionIndex={currentQuestionIndex}
        onQuestionClick={handleQuestionClick}
        onPrev={handlePrev}
        onNext={handleNext}
        hasPrev={hasPrev}
        hasNext={hasNext}
        answers={answers}
        visitedQuestions={visitedQuestions}
        isLocked={isLocked}
      />

      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30">
          <div className="bg-white rounded-xl border border-gray-200 p-6 w-full max-w-md shadow-xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Submit Test?</h3>
            <p className="text-sm text-gray-500 mb-2">
              You have answered <span className="font-medium text-gray-900">{answeredCount}</span> of{' '}
              <span className="font-medium text-gray-900">{totalQuestions}</span> questions.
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
                className="flex-1 px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </div>
        </div>
      )}

      {showTimeUpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-xl border border-gray-200 p-6 w-full max-w-md shadow-xl text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Time&apos;s Up!</h3>
            <p className="text-sm text-gray-500 mb-5">
              Your test time has expired. Your answers have been saved and the test will now be submitted automatically.
            </p>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'View Results'}
            </button>
          </div>
        </div>
      )}

      {showAllNotes && (
        <AllNotesModal
          notes={notes}
          questions={allQuestions}
          onEditNote={handleEditNote}
          onDeleteNote={handleDeleteNote}
          onClose={() => setShowAllNotes(false)}
        />
      )}

      {showNoteModal && (
        <NoteModal
          selectedText={showNoteModal.text}
          initialNote={showNoteModal.existing?.note || null}
          onSave={(selectedText, noteText) => {
            if (showNoteModal.existing) {
              setNotes(prev =>
                prev.map(n => n.id === showNoteModal.existing.id ? { ...n, note: noteText } : n)
              );
            } else {
              handleNote({ id: `note-${Date.now()}`, questionId: showNoteModal.questionId, text: selectedText, note: noteText });
            }
            setShowNoteModal(null);
          }}
          onClose={() => setShowNoteModal(null)}
        />
      )}
    </div>
  );
}

function NoteBadgeInline({ note, onEdit, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(note.note);

  return (
    <div className="flex items-start gap-1.5 mt-1">
      <button
        onClick={() => setExpanded(!expanded)}
        className="shrink-0 mt-1 w-2 h-2 bg-red-500 rounded-full hover:bg-red-600 transition-colors"
        title="Has note"
      />
      {expanded && (
        <div className="flex-1 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-xs text-gray-700">
          <div className="flex items-center justify-between mb-1">
            <span className="font-medium text-amber-800 text-[10px] uppercase tracking-wider">Note</span>
            <div className="flex items-center gap-1">
              <button onClick={() => { setEditing(!editing); setEditText(note.note); }} className="text-amber-400 hover:text-amber-600 p-0.5">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button onClick={onDelete} className="text-red-400 hover:text-red-600 p-0.5">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
              <button onClick={() => setExpanded(false)} className="text-amber-400 hover:text-amber-600 p-0.5">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
          <p className="italic">&ldquo;{note.text}&rdquo;</p>
          {editing ? (
            <div className="mt-1">
              <textarea
                value={editText}
                onChange={e => setEditText(e.target.value)}
                className="w-full px-2 py-1 border border-amber-300 rounded text-xs resize-none"
                rows={2}
                autoFocus
              />
              <div className="flex gap-1 mt-1">
                <button
                  onClick={() => { onEdit(editText); setEditing(false); }}
                  className="px-2 py-0.5 bg-amber-500 text-white text-[10px] rounded hover:bg-amber-600"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="px-2 py-0.5 border border-gray-200 text-[10px] rounded hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-1 text-gray-600">{note.note}</p>
          )}
        </div>
      )}
    </div>
  );
}
