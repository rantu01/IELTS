'use client';
import { use, useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { tests } from '@/data/tests';

export default function TestDetailPage({ params }) {
  const resolvedParams = use(params);
  const test = tests.find(t => t.id === resolvedParams.id);
  const videoRef = useRef(null);
  const [videoEnded, setVideoEnded] = useState(false);
  const [videoStarted, setVideoStarted] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const onEnd = () => { setVideoEnded(true); };
    const onPlay = () => { setVideoStarted(true); setShowOverlay(false); };

    v.addEventListener('ended', onEnd);
    v.addEventListener('play', onPlay);

    const tryPlay = async () => {
      try {
        await v.play();
        setVideoStarted(true);
        setShowOverlay(false);
      } catch {
        setShowOverlay(true);
      }
    };
    tryPlay();

    return () => {
      v.removeEventListener('ended', onEnd);
      v.removeEventListener('play', onPlay);
    };
  }, []);

  const handleStartVideo = async () => {
    const v = videoRef.current;
    if (!v) return;
    try {
      await v.play();
      setVideoStarted(true);
      setShowOverlay(false);
    } catch {}
  };

  if (!test) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Test Not Found</h1>
        <p className="text-gray-500 mb-6">The test you are looking for does not exist.</p>
        <Link href="/tests" className="inline-flex items-center px-5 py-2.5 bg-[#2563EB] text-white font-medium rounded-lg hover:bg-[#1D4ED8] transition-all">
          Browse Tests
        </Link>
      </div>
    );
  }

  const typeIcons = { listening: '🎧', reading: '📖', writing: '✍️' };
  const isListening = test.type === 'listening';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <Link href="/tests" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-[#2563EB] transition-colors mb-6">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
        </svg>
        Back to Tests
      </Link>

      {isListening && (
        <div className="relative rounded-xl overflow-hidden bg-black mb-6 aspect-video">
          <video
            ref={videoRef}
            className="w-full h-full object-contain bg-black"
            playsInline
            muted={false}
            preload="auto"
            disablePictureInPicture
            controlsList="nodownload noremoteplayback noplaybackrate"
            style={{ pointerEvents: videoStarted ? 'none' : 'auto' }}
          >
            <source src="/IELTS Listening Test Instruction.mp4" type="video/mp4" />
          </video>

          {showOverlay && !videoStarted && (
            <div
              onClick={handleStartVideo}
              className="absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer hover:bg-black/50 transition-colors"
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-white/20 flex items-center justify-center backdrop-blur">
                  <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <p className="text-white text-sm font-medium">Click to play instruction video</p>
              </div>
            </div>
          )}

          {videoStarted && !videoEnded && (
            <div className="absolute top-3 left-3 bg-black/60 text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-2">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              Playing Instruction Video
            </div>
          )}

          {videoEnded && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <div className="bg-white rounded-lg px-5 py-2.5 text-sm font-medium text-gray-900 shadow-lg">
                ✓ Instruction complete
              </div>
            </div>
          )}
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8">
        <div className="flex items-start gap-4 mb-6">
          <span className="text-3xl">{typeIcons[test.type] || '📝'}</span>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{test.title}</h1>
            <p className="text-gray-500 mt-1">{test.subtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-6">
          <span className="px-3 py-1.5 bg-blue-50 text-[#2563EB] text-sm font-medium rounded-lg">IELTS {test.category.charAt(0).toUpperCase() + test.category.slice(1)}</span>
          <span className="px-3 py-1.5 bg-gray-50 text-gray-600 text-sm font-medium rounded-lg">{test.duration} minutes</span>
          <span className="px-3 py-1.5 bg-gray-50 text-gray-600 text-sm font-medium rounded-lg">{test.totalQuestions} questions</span>
          <span className="px-3 py-1.5 bg-gray-50 text-gray-600 text-sm font-medium rounded-lg">{test.sections?.length || 0} sections</span>
        </div>

        <div className="border-t border-gray-200 pt-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">Test Sections</h2>
          <div className="space-y-3">
            {(test.sections || []).map((section, idx) => (
              <div key={section.id || idx} className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-medium text-gray-900 text-sm">{section.title}</h3>
                  <span className="text-xs text-gray-500">{section.questions?.length || 0} questions</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{section.instructions || ''}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h4 className="text-sm font-medium text-amber-800 mb-1">Before You Start</h4>
              <ul className="text-xs text-amber-700 space-y-1 list-disc list-inside">
                <li>Ensure you have a quiet environment and stable internet connection.</li>
                <li>For Listening tests, use headphones for the best audio experience.</li>
                <li>The timer will start as soon as you begin the test.</li>
                <li>Your answers are saved automatically. You can leave and come back.</li>
                <li>Submit your test before the timer runs out.</li>
              </ul>
            </div>
          </div>
        </div>

        <Link
          href={`/exam/${test.id}`}
          className={`block w-full text-center px-6 py-3 rounded-xl text-base font-medium transition-all active:scale-[0.98] ${
            isListening && !videoEnded && videoStarted
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed pointer-events-none'
              : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
          }`}
          onClick={isListening && !videoEnded && videoStarted ? (e) => e.preventDefault() : undefined}
        >
          {isListening && videoStarted && !videoEnded
            ? 'Please wait for instruction video to finish...'
            : 'Start Exam'}
        </Link>
      </div>
    </div>
  );
}
