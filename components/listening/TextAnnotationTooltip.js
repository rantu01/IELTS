'use client';

export default function TextAnnotationTooltip({ position, selectedText, onHighlight, onNote, onClose }) {
  if (!position) return null;

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div
        className="fixed z-50 flex items-center gap-1 bg-gray-900 text-white rounded-lg shadow-xl px-2 py-1.5"
        style={{
          left: position.x,
          top: position.y + 8,
          transform: 'translateX(-50%)',
        }}
      >
        <button
          onClick={() => onHighlight(selectedText)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium hover:bg-gray-700 transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
          Highlight
        </button>
        <div className="w-px h-4 bg-gray-600" />
        <button
          onClick={() => onNote(selectedText)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium hover:bg-gray-700 transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Note
        </button>
      </div>
    </>
  );
}
