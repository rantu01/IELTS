'use client';
import { useRef, useEffect } from 'react';

export default function BackgroundAudio({ src, onPlayStateChange }) {
  const audioRef = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !src || startedRef.current) return;

    const onCanPlay = () => {
      const tryPlay = async () => {
        try {
          await audio.play();
          startedRef.current = true;
          onPlayStateChange?.(true);
        } catch {
          const handleInteraction = () => {
            audio.play().catch(() => {});
            onPlayStateChange?.(true);
            startedRef.current = true;
            document.removeEventListener('click', handleInteraction);
          };
          document.addEventListener('click', handleInteraction, { once: true });
        }
      };
      tryPlay();
    };

    audio.addEventListener('canplaythrough', onCanPlay, { once: true });
    if (audio.readyState >= 4) onCanPlay();

    const onEnded = () => onPlayStateChange?.(false);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('canplaythrough', onCanPlay);
      audio.removeEventListener('ended', onEnded);
    };
  }, [src, onPlayStateChange]);

  return (
    <audio ref={audioRef} src={src || undefined} preload="auto" />
  );
}
