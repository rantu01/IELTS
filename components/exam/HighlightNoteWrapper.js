'use client';
import { useState, useCallback, useRef, useEffect } from 'react';
import TextAnnotationTooltip from '@/components/listening/TextAnnotationTooltip';
import NoteModal from '@/components/listening/NoteModal';

export default function HighlightNoteWrapper({
  questionId,
  questionNumber,
  children,
  highlights,
  onHighlight,
  onRemoveHighlight,
  notes,
  onNote,
  isLocked,
}) {
  const [tooltip, setTooltip] = useState(null);
  const [noteModal, setNoteModal] = useState(null);
  const containerRef = useRef(null);

  const handleMouseUp = useCallback((e) => {
    if (isLocked) return;
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || !selection.toString().trim()) {
      setTooltip(null);
      return;
    }
    const text = selection.toString().trim();
    if (text.length < 2) {
      setTooltip(null);
      return;
    }

    const container = containerRef.current;
    if (container && !container.contains(selection.anchorNode)) {
      setTooltip(null);
      return;
    }

    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    setTooltip({
      x: rect.left + rect.width / 2,
      y: rect.bottom,
      text,
    });
  }, [isLocked]);

  const handleHighlightAction = useCallback((selectedText) => {
    if (isLocked) return;
    const key = `hl-${questionId}-${Date.now()}`;
    onHighlight?.({ key, questionId, text: selectedText });
    setTooltip(null);
    window.getSelection()?.removeAllRanges();
  }, [questionId, onHighlight, isLocked]);

  const handleNoteAction = useCallback((selectedText) => {
    if (isLocked) return;
    setNoteModal({ text: selectedText });
    setTooltip(null);
    window.getSelection()?.removeAllRanges();
  }, [isLocked]);

  const handleNoteSave = useCallback((selectedText, noteText) => {
    if (isLocked) return;
    const noteId = `note-${questionId}-${Date.now()}`;
    onNote?.({ id: noteId, questionId, text: selectedText, note: noteText });
    setNoteModal(null);
  }, [questionId, onNote, isLocked]);

  const questionHighlights = highlights?.filter(h => h.questionId === questionId) || [];
  const questionNotes = notes?.filter(n => n.questionId === questionId) || [];

  return (
    <div
      ref={containerRef}
      onMouseUp={handleMouseUp}
      className="relative"
    >
      {children}

      {questionNotes.length > 0 && (
        <div className="mt-2 space-y-1.5">
          {questionNotes.map(n => (
            <NoteBadge key={n.id} note={n} />
          ))}
        </div>
      )}

      {tooltip && (
        <TextAnnotationTooltip
          position={tooltip}
          selectedText={tooltip.text}
          onHighlight={handleHighlightAction}
          onNote={handleNoteAction}
          onClose={() => setTooltip(null)}
        />
      )}

      {noteModal && (
        <NoteModal
          selectedText={noteModal.text}
          initialNote={null}
          onSave={handleNoteSave}
          onClose={() => setNoteModal(null)}
        />
      )}
    </div>
  );
}

function NoteBadge({ note }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex items-start gap-1.5">
      <button
        onClick={() => setExpanded(!expanded)}
        className="shrink-0 mt-0.5 w-2 h-2 bg-red-500 rounded-full hover:bg-red-600 transition-colors"
        title="Has note"
      />
      {expanded && (
        <div className="flex-1 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-xs text-gray-700">
          <div className="flex items-center justify-between mb-1">
            <span className="font-medium text-amber-800 text-[10px] uppercase tracking-wider">Note</span>
            <button
              onClick={() => setExpanded(false)}
              className="text-amber-400 hover:text-amber-600"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p className="italic">&ldquo;{note.text}&rdquo;</p>
          <p className="mt-1 text-gray-600">{note.note}</p>
        </div>
      )}
    </div>
  );
}
