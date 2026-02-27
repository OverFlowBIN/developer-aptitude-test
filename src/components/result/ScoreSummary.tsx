import { TestResult } from '@/types';

interface ScoreSummaryProps {
  result: TestResult;
}

const TYPE_EMOJI: Record<string, string> = {
  frontend: '🎨', backend: '🖥️', fullstack: '⚡', devops: '🔧', pm: '📋',
  leader: '👑', analyst: '📊', creator: '💡', executor: '🚀', communicator: '🤝',
};

export default function ScoreSummary({ result }: ScoreSummaryProps) {
  const emoji = TYPE_EMOJI[result.resultType] || '📝';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
      <p className="text-gray-500 mb-1">
        {result.userName}님의 {result.testType === 'developer' ? '개발자' : '임직원'} 적성검사 결과
      </p>

      <div className="my-6">
        <div className="text-5xl font-bold text-gray-900">
          {result.totalScore}
          <span className="text-2xl text-gray-400 font-normal"> / 100</span>
        </div>
      </div>

      <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-5 py-2.5 rounded-full text-lg font-semibold">
        <span>{emoji}</span>
        <span>{result.resultLabel}</span>
      </div>

      <p className="mt-4 text-gray-600 text-sm max-w-md mx-auto leading-relaxed">
        {result.resultDescription}
      </p>
    </div>
  );
}
