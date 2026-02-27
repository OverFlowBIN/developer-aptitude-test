'use client';

interface AnswerSelectorProps {
  selectedScore: number | null;
  onSelect: (score: 1 | 2 | 3 | 4 | 5) => void;
}

const OPTIONS = [
  { score: 1 as const, label: '매우 그렇지 않다' },
  { score: 2 as const, label: '그렇지 않다' },
  { score: 3 as const, label: '보통이다' },
  { score: 4 as const, label: '그렇다' },
  { score: 5 as const, label: '매우 그렇다' },
];

export default function AnswerSelector({ selectedScore, onSelect }: AnswerSelectorProps) {
  return (
    <div className="space-y-3">
      {OPTIONS.map(opt => (
        <button
          key={opt.score}
          onClick={() => onSelect(opt.score)}
          className={`w-full text-left px-5 py-3.5 rounded-xl border-2 transition-all ${
            selectedScore === opt.score
              ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium'
              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
          }`}
        >
          <span className="inline-flex items-center gap-3">
            <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              selectedScore === opt.score ? 'border-blue-500' : 'border-gray-300'
            }`}>
              {selectedScore === opt.score && (
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              )}
            </span>
            {opt.label}
          </span>
        </button>
      ))}
    </div>
  );
}
