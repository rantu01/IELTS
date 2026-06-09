'use client';

export default function ExamHeader({
  testTitle,
  formattedTime,
  isWarning,
  isCritical,
  audioPlaying,
  onToggleFullscreen,
  onTogglePalette,
  paletteOpen,
  onNextPart,
  hasNextPart
}) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 h-[70px]">
      <div className="h-full flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#2563EB] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">I</span>
            </div>
            <span className="font-semibold text-gray-900 text-base hidden sm:inline">IELTS Mock</span>
          </div>
          <div className="w-px h-6 bg-gray-200 hidden sm:block" />
          <span className="text-sm font-medium text-gray-700">{testTitle}</span>
        </div>

        <div className="flex items-center gap-4">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-medium transition-all ${
            isCritical ? 'bg-red-50 border-red-200 text-red-600' :
            isWarning ? 'bg-amber-50 border-amber-200 text-amber-600' :
            'bg-gray-50 border-gray-200 text-gray-700'
          }`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="hidden xs:inline">{formattedTime}</span>
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onToggleFullscreen}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-500"
              aria-label="Toggle fullscreen"
              title="Fullscreen"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            </button>
            <button
              onClick={onTogglePalette}
              className={`p-2 rounded-lg transition-colors ${paletteOpen ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-100 text-gray-500'}`}
              aria-label="Toggle question palette"
              title="Question Palette"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            {hasNextPart && (
              <button
                onClick={onNextPart}
                className="px-3 py-1.5 bg-[#2563EB] text-white text-sm font-medium rounded-lg hover:bg-[#1D4ED8] transition-colors"
              >
                Next Part
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
