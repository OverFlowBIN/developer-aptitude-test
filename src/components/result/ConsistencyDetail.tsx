import { ConsistencyResult } from '@/types';

interface ConsistencyDetailProps {
  consistencyData: ConsistencyResult;
}

function getBarColor(score: number): string {
  if (score >= 80) return 'bg-green-500';
  if (score >= 60) return 'bg-yellow-500';
  return 'bg-red-400';
}

function getScoreColor(score: number): string {
  if (score >= 80) return 'text-green-600';
  if (score >= 60) return 'text-yellow-600';
  return 'text-red-500';
}

export default function ConsistencyDetail({ consistencyData }: ConsistencyDetailProps) {
  const { metrics, level } = consistencyData;

  // Calculate same response pattern score for display
  const samePatternScore = metrics.sameResponseRate > 70
    ? 0
    : metrics.sameResponseRate > 50
      ? Math.round(((70 - metrics.sameResponseRate) / 20) * 60)
      : Math.round(60 + ((50 - metrics.sameResponseRate) / 50) * 40);

  const indicators = [
    {
      label: '동일 응답 패턴',
      score: samePatternScore,
      detail: `동일 응답률 ${metrics.sameResponseRate}% / 최대 연속 ${metrics.longestStreak}회`,
    },
    {
      label: '역채점 일관성',
      score: metrics.reverseConsistencyScore,
      detail: `정방향-역방향 문항 간 일관성`,
    },
    {
      label: '응답 시간',
      score: metrics.averageTimePerQuestion > 0
        ? (metrics.averageTimePerQuestion < 2 ? 0 : metrics.averageTimePerQuestion < 3 ? 50 : metrics.averageTimePerQuestion < 5 ? 75 : 100)
        : 75,
      detail: metrics.averageTimePerQuestion > 0
        ? `평균 ${metrics.averageTimePerQuestion}초/문항`
        : '시간 데이터 없음',
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">응답 일관성 분석</h3>

      {level === 'low' && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          응답 일관성이 낮습니다. 재검사를 권장합니다.
        </div>
      )}

      {metrics.timingSuspicious && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-700 text-sm">
          응답 시간이 매우 빠릅니다. 충분히 고민한 후 응답했는지 확인해주세요.
        </div>
      )}

      <div className="space-y-4">
        {indicators.map((ind) => (
          <div key={ind.label}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium text-gray-700">{ind.label}</span>
              <span className="flex items-center gap-2 text-sm">
                <span className="text-gray-500">{ind.detail}</span>
                <span className={`font-semibold ${getScoreColor(ind.score)}`}>{ind.score}점</span>
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${getBarColor(ind.score)}`}
                style={{ width: `${ind.score}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Category-level reverse consistency */}
      {metrics.categoryConsistencies.some(c => c.hasReverseItems) && (
        <div className="mt-6 pt-4 border-t border-gray-100">
          <h4 className="text-sm font-medium text-gray-700 mb-3">범주별 역채점 일관성</h4>
          <div className="space-y-2">
            {metrics.categoryConsistencies
              .filter(c => c.hasReverseItems)
              .map((cat) => (
                <div key={cat.category} className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 w-24 shrink-0">{cat.label}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full ${getBarColor(cat.score)}`}
                      style={{ width: `${cat.score}%` }}
                    />
                  </div>
                  <span className={`text-xs font-medium w-10 text-right ${getScoreColor(cat.score)}`}>
                    {cat.score}점
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
