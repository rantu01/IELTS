'use client';

export default function InstructionBar({ partNumber, title, instructions }) {
  return (
    <div className="bg-[#F8FAFC] border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-3">
      <div className="flex items-center gap-2 text-sm">
        <span className="font-semibold text-gray-900">
          Part {partNumber}
        </span>
        <span className="text-gray-300">|</span>
        <span className="text-gray-600">{title}</span>
        {instructions && (
          <>
            <span className="text-gray-300 hidden sm:inline">|</span>
            <span className="text-gray-500 hidden sm:inline truncate max-w-xl">{instructions}</span>
          </>
        )}
      </div>
    </div>
  );
}
