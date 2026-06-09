'use client';

export default function LeftPanel({ part, testType }) {
  if (!part) return null;

  return (
    <div className="h-full overflow-y-auto p-6 lg:p-8">
      {testType === 'listening' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 text-sm mb-3">Context</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{part.context}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 text-sm mb-3">Instructions</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{part.instructions}</p>
          </div>
        </div>
      )}

      {testType === 'reading' && (
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-900 text-sm mb-3">Passage</h3>
          <div className="text-sm text-gray-600 leading-relaxed space-y-3">
            <p>This is a sample reading passage. In a real IELTS test, this would contain the full reading passage text for the candidate to read and reference while answering questions.</p>
            <p>The passage would typically be 700-900 words long and cover an academic topic appropriate for IELTS level.</p>
          </div>
        </div>
      )}
    </div>
  );
}
