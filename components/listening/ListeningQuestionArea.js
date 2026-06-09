'use client';
import { useRef, useCallback, useEffect, useState } from 'react';
import TextAnnotationTooltip from './TextAnnotationTooltip';
import NoteModal from './NoteModal';

function HighlightableText({ text, highlightKey, highlights, onHighlightClick }) {
  const highlight = highlights.find(h => h.key === highlightKey);
  if (highlight) {
    return (
      <mark
        onClick={() => onHighlightClick(highlightKey)}
        className="bg-yellow-200 cursor-pointer rounded-sm px-0.5 transition-colors hover:bg-yellow-300"
      >
        {text}
      </mark>
    );
  }
  return <span>{text}</span>;
}

function InlineInput({ id, number, value, onChange, hasNote, onNoteClick }) {
  return (
    <span className="relative inline-flex items-center">
      <input
        type="text"
        value={value || ''}
        onChange={e => onChange(id, e.target.value)}
        className="w-24 sm:w-28 px-2 py-1 border-b-2 border-blue-500 bg-blue-50/40 text-sm text-gray-900 font-medium focus:outline-none focus:bg-blue-50/80 transition-colors text-center"
        placeholder={String(number)}
        autoComplete="off"
      />
      {hasNote && (
        <button
          onClick={() => onNoteClick?.(id)}
          className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"
          aria-label="Has note"
        />
      )}
    </span>
  );
}

export default function ListeningQuestionArea({
  part,
  answers,
  onAnswer,
  highlights,
  onHighlight,
  notes,
  onNote,
  onRemoveHighlight,
  contrast,
  textSize,
}) {
  const [tooltip, setTooltip] = useState(null);
  const [noteModal, setNoteModal] = useState(null);
  const [localHighlights, setLocalHighlights] = useState(highlights || []);
  const contentRef = useRef(null);

  useEffect(() => {
    setLocalHighlights(highlights || []);
  }, [highlights]);

  const handleHighlightClick = useCallback((key) => {
    setLocalHighlights(prev => prev.filter(h => h.key !== key));
    onRemoveHighlight?.(key);
  }, [onRemoveHighlight]);

  const handleMouseUp = useCallback((e) => {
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
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    setTooltip({
      x: rect.left + rect.width / 2,
      y: rect.bottom,
      text,
    });
  }, []);

  const handleHighlightAction = useCallback((selectedText) => {
    const key = `hl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setLocalHighlights(prev => [...prev, { key, text: selectedText }]);
    onHighlight?.({ key, text: selectedText });
    setTooltip(null);
    window.getSelection()?.removeAllRanges();
  }, [onHighlight]);

  const handleNoteAction = useCallback((selectedText) => {
    setNoteModal({ text: selectedText });
    setTooltip(null);
    window.getSelection()?.removeAllRanges();
  }, []);

  const handleNoteSave = useCallback((selectedText, noteText) => {
    const noteId = `note-${Date.now()}`;
    onNote?.({ id: noteId, questionId: null, text: selectedText, note: noteText });
    setNoteModal(null);
  }, [onNote]);

  const getNoteForQuestion = useCallback((qId) => {
    return notes?.find(n => n.questionId === qId);
  }, [notes]);

  const renderParts = useCallback((parts, qaMap) => {
    return parts.map((part, idx) => {
      if (part.type === 'text') {
        const hlKey = `${part.value}-${idx}`;
        const hl = localHighlights.find(h => h.text === part.value || h.key === hlKey);
        if (hl) {
          return (
            <HighlightableText
              key={`${hlKey}-${idx}`}
              text={part.value}
              highlightKey={hl.key}
              highlights={localHighlights}
              onHighlightClick={handleHighlightClick}
            />
          );
        }
        return <span key={`${part.value}-${idx}`}>{part.value}</span>;
      }
      if (part.type === 'input') {
        const note = getNoteForQuestion(part.id);
        return (
          <InlineInput
            key={part.id}
            id={part.id}
            number={part.number}
            value={qaMap[part.id]}
            onChange={onAnswer}
            hasNote={!!note}
            onNoteClick={() => {}}
          />
        );
      }
      return null;
    });
  }, [localHighlights, onAnswer, handleHighlightClick, getNoteForQuestion]);

  const qaMap = answers || {};

  const textSizeClass = textSize === 'large' ? 'text-base' : textSize === 'small' ? 'text-xs' : 'text-sm';
  const headingSize = textSize === 'large' ? 'text-lg' : textSize === 'small' ? 'text-sm' : 'text-base';
  const subHeadingSize = textSize === 'large' ? 'text-base' : textSize === 'small' ? 'text-xs' : 'text-sm';

  if (!part) return null;

  const section1 = part.sections?.[0];
  const section2 = part.sections?.[1];

  return (
    <div
      ref={contentRef}
      onMouseUp={handleMouseUp}
      className="h-full overflow-y-auto p-4 sm:p-6 lg:p-8 select-auto"
    >
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">
          <p className={`${textSizeClass} text-gray-600 font-medium`}>
            <span className="font-semibold text-gray-900">Part 4:</span> {part.instruction}
          </p>
        </div>

        {section1 && (
          <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6">
            <h2 className={`${headingSize} font-bold text-gray-900 mb-1`}>{section1.title}</h2>
            <p className={`${textSizeClass} text-gray-500 mb-4`}>{section1.instruction}</p>

            {section1.subSections?.map((sub, si) => (
              <div key={si} className="mb-5 last:mb-0">
                <h3 className={`${subHeadingSize} font-semibold text-gray-800 mb-3`}>{sub.title}</h3>
                <ul className="space-y-3">
                  {sub.items.map((item, ii) => (
                    <li key={item.id || ii} className="flex items-start gap-2">
                      <span className="text-gray-400 mt-0.5 shrink-0">•</span>
                      <div className={`${textSizeClass} text-gray-700 leading-relaxed`}>
                        {renderParts(item.parts, qaMap)}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {section2 && (
          <div className="bg-white rounded-xl border border-gray-200 p-5 sm:p-6">
            <h2 className={`${headingSize} font-bold text-gray-900 mb-1`}>{section2.title}</h2>
            <p className={`${textSizeClass} text-gray-500 mb-4`}>{section2.instruction}</p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    {section2.headers.map((header, hi) => (
                      <th
                        key={hi}
                        className="border-2 border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900 w-1/2"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section2.rows.map((row, ri) => (
                    <tr key={ri} className="even:bg-gray-50/50">
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className="border-2 border-gray-300 px-4 py-3 text-sm text-gray-700"
                        >
                          {renderParts(cell.parts, qaMap)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="h-4" />
      </div>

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
          onSave={handleNoteSave}
          onClose={() => setNoteModal(null)}
        />
      )}
    </div>
  );
}
