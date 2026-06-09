'use client';
import { useState } from 'react';
import Link from 'next/link';
import { tests } from '@/data/tests';

export default function TestsPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Tests' },
    { id: 'academic', label: 'Academic' },
    { id: 'general', label: 'General' },
    { id: 'listening', label: 'Listening' },
    { id: 'reading', label: 'Reading' },
    { id: 'writing', label: 'Writing' },
  ];

  const filteredTests = activeFilter === 'all'
    ? tests
    : tests.filter(t => t.category === activeFilter || t.type === activeFilter);

  const difficultyColors = {
    easy: 'bg-green-50 text-success',
    medium: 'bg-amber-50 text-amber-600',
    hard: 'bg-red-50 text-error',
  };

  const typeIcons = {
    listening: '🎧',
    reading: '📖',
    writing: '✍️',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-text">Mock Tests</h1>
        <p className="mt-2 text-text-secondary">Choose a test and start practicing.</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {filters.map(f => (
          <button
            key={f.id}
            onClick={() => setActiveFilter(f.id)}
            className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all ${
              activeFilter === f.id
                ? 'bg-primary text-white border-primary'
                : 'bg-white text-text-secondary border-border hover:border-primary hover:text-primary'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTests.length === 0 && (
          <div className="col-span-full text-center py-12">
            <p className="text-text-secondary">No tests found matching this filter.</p>
          </div>
        )}
        {filteredTests.map(test => (
          <div key={test.id} className="bg-white rounded-xl border border-border p-5 hover:shadow-md transition-shadow flex flex-col">
            <div className="flex items-start justify-between mb-3">
              <span className="text-2xl">{typeIcons[test.type] || '📝'}</span>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${difficultyColors[test.difficulty]}`}>
                {test.difficulty.charAt(0).toUpperCase() + test.difficulty.slice(1)}
              </span>
            </div>

            <h3 className="font-semibold text-text mb-1">{test.title}</h3>
            <p className="text-xs text-text-secondary mb-4">{test.subtitle}</p>

            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-text-secondary mb-4">
              <span>{test.duration} minutes</span>
              <span>{test.totalQuestions} questions</span>
              <span className={`px-2 py-0.5 rounded ${test.category === 'academic' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>
                {test.category.charAt(0).toUpperCase() + test.category.slice(1)}
              </span>
            </div>

            <div className="mt-auto pt-4 border-t border-border">
              <Link
                href={`/tests/${test.id}`}
                className="block w-full text-center px-4 py-2.5 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-all active:scale-[0.98]"
              >
                View Test
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
