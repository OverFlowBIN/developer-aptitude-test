'use client';

import { Question } from '@/types';
import AnswerSelector from './AnswerSelector';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedScore: number | null;
  onAnswer: (score: 1 | 2 | 3 | 4 | 5) => void;
  onPrev: () => void;
  onNext: () => void;
  isFirst: boolean;
  isLast: boolean;
}

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedScore,
  onAnswer,
  onPrev,
  onNext,
  isFirst,
  isLast,
}: QuestionCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
      <div className="mb-6">
        <span className="text-sm text-blue-600 font-medium">
          Q{questionNumber}
        </span>
        <h3 className="text-lg font-semibold text-gray-900 mt-1">
          {question.text}
        </h3>
      </div>

      <AnswerSelector
        selectedScore={selectedScore}
        onSelect={onAnswer}
      />

      <div className="flex justify-between mt-8">
        <button
          onClick={onPrev}
          disabled={isFirst}
          className="px-6 py-2.5 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          이전
        </button>
        <button
          onClick={onNext}
          disabled={selectedScore === null}
          className={`px-6 py-2.5 rounded-lg font-medium transition-colors ${
            isLast
              ? 'bg-green-600 text-white hover:bg-green-700 disabled:bg-gray-300'
              : 'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-300'
          } disabled:cursor-not-allowed`}
        >
          {isLast ? '제출하기' : '다음'}
        </button>
      </div>
    </div>
  );
}
