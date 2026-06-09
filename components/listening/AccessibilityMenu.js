'use client';

const contrastOptions = [
  { value: 'default', label: 'Default' },
  { value: 'high-contrast', label: 'High Contrast' },
  { value: 'pastel', label: 'Pastel' },
];

const textSizeOptions = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
];

export default function AccessibilityMenu({ contrast, textSize, onContrastChange, onTextSizeChange, onClose }) {
  return (
    <div className="absolute top-full right-0 mt-2 w-72 bg-white rounded-xl border border-gray-200 shadow-xl z-50 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-900">Accessibility</h3>
        <button
          onClick={onClose}
          className="p-1 rounded-lg hover:bg-gray-100 text-gray-400"
          aria-label="Close menu"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-2">Contrast</label>
          <div className="flex gap-2">
            {contrastOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => onContrastChange(opt.value)}
                className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
                  contrast === opt.value
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-2">Text Size</label>
          <div className="flex gap-2">
            {textSizeOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => onTextSizeChange(opt.value)}
                className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
                  textSize === opt.value
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
