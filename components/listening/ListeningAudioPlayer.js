'use client';
import { useRef, useState, useCallback, useEffect } from 'react';

export default function ListeningAudioPlayer({ audioUrl, onPlayStateChange }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const audioRef = useRef(null);

  const handlePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || hasStarted) return;
    audio.play().catch(() => {});
    setHasStarted(true);
    setIsPlaying(true);
    onPlayStateChange?.(true);
  }, [hasStarted, onPlayStateChange]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onEnded = () => {
      setIsPlaying(false);
      onPlayStateChange?.(false);
    };

    audio.addEventListener('ended', onEnded);
    return () => {
      audio.removeEventListener('ended', onEnded);
    };
  }, [onPlayStateChange]);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center gap-4">
        {!hasStarted ? (
          <button
            onClick={handlePlay}
            className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-all shrink-0"
            aria-label="Play audio"
          >
            <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        ) : (
          <div className="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
            </svg>
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900">Section 4 Audio</span>
            {isPlaying && (
              <span className="flex items-center gap-1.5 text-xs text-green-600 font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                Playing
              </span>
            )}
          </div>
          {isPlaying && (
            <div className="mt-2 flex items-center gap-1">
              <span className="h-3 w-0.5 bg-blue-500 animate-pulse rounded" />
              <span className="h-3 w-0.5 bg-blue-500 animate-pulse rounded" style={{ animationDelay: '0.1s' }} />
              <span className="h-3 w-0.5 bg-blue-500 animate-pulse rounded" style={{ animationDelay: '0.2s' }} />
              <span className="h-3 w-0.5 bg-blue-500 animate-pulse rounded" style={{ animationDelay: '0.3s' }} />
              <span className="h-3 w-0.5 bg-blue-500 animate-pulse rounded" style={{ animationDelay: '0.4s' }} />
            </div>
          )}
        </div>
      </div>
      <audio ref={audioRef} src={audioUrl} preload="auto" />
    </div>
  );
}
