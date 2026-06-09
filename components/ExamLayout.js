'use client';
import { useState } from 'react';
import Timer from './Timer';
import QuestionPalette from './QuestionPalette';

export default function ExamLayout({ children, totalQuestions, onTimeUp }) {
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <header className="sticky top-0 z-40 bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">I</span>
            </div>
            <span className="text-sm font-semibold text-text hidden sm:inline">IELTS Mock Exam</span>
          </div>

          <div className="flex items-center gap-3">
            <Timer onTimeUp={onTimeUp} />
            <button
              onClick={() => setPaletteOpen(!paletteOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-primary bg-primary-light rounded-lg hover:bg-blue-100 transition-colors lg:hidden"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
              Questions
            </button>
          </div>
        </div>
      </header>

      {paletteOpen && (
        <div className="fixed inset-0 z-30 lg:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setPaletteOpen(false)} />
          <div className="absolute right-0 top-14 bottom-0 w-72 bg-white border-l border-border p-4 overflow-y-auto shadow-xl">
            <QuestionPalette onClose={() => setPaletteOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
          {children}
        </main>
        <aside className="hidden lg:block w-72 xl:w-80 p-4 lg:p-6 lg:pt-8 border-l border-border">
          <QuestionPalette />
        </aside>
      </div>
    </div>
  );
}
