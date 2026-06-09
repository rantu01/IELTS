'use client';
import { useMemo, useState } from 'react';

export default function AllNotesModal({ notes, questions, onEditNote, onDeleteNote, onClose }) {
  const grouped = useMemo(() => {
    const map = {};
    notes.forEach(n => {
      const q = questions.find(q => q.id === n.questionId);
      const num = q ? q.number : '?';
      if (!map[num]) map[num] = [];
      map[num].push(n);
    });
    return Object.entries(map).sort(([a], [b]) => Number(a) - Number(b));
  }, [notes, questions]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30">
      <div className="bg-white rounded-xl border border-gray-200 w-full max-w-lg max-h-[80vh] shadow-xl flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <h3 className="text-sm font-semibold text-gray-900">All Notes ({notes.length})</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 text-gray-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {grouped.length === 0 ? (
            <div className="text-center py-10">
              <svg className="w-10 h-10 mx-auto text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <p className="text-sm text-gray-400">No notes yet.</p>
              <p className="text-xs text-gray-400 mt-1">Select text in any question and click Note to add one.</p>
            </div>
          ) : (
            grouped.map(([qNum, qNotes]) => (
              <div key={qNum}>
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Question {qNum}
                </h4>
                <div className="space-y-2">
                  {qNotes.map(n => (
                    <NoteCard key={n.id} note={n} onEdit={onEditNote} onDelete={onDeleteNote} />
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function NoteCard({ note, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(note.note);

  return (
    <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-amber-700 italic mb-1 truncate">
            &ldquo;{note.text}&rdquo;
          </p>
          {editing ? (
            <textarea
              value={editText}
              onChange={e => setEditText(e.target.value)}
              className="w-full px-2 py-1.5 border border-amber-300 rounded text-xs resize-none bg-white"
              rows={2}
              autoFocus
            />
          ) : (
            <p className="text-gray-700 text-xs">{note.note}</p>
          )}
        </div>
        <div className="flex items-center gap-0.5 shrink-0">
          <button
            onClick={() => { setEditing(!editing); setEditText(note.note); }}
            className="p-1 rounded hover:bg-amber-100 text-amber-500 transition-colors"
            title="Edit"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="p-1 rounded hover:bg-amber-100 text-red-400 transition-colors"
            title="Delete"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
      {editing && (
        <div className="flex gap-1.5 mt-2">
          <button
            onClick={() => { onEdit(note.id, editText); setEditing(false); }}
            className="px-3 py-1 bg-amber-500 text-white text-xs rounded-md hover:bg-amber-600 transition-colors"
          >
            Save
          </button>
          <button
            onClick={() => setEditing(false)}
            className="px-3 py-1 border border-gray-200 text-xs rounded-md hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
