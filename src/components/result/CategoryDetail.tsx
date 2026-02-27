import { CategoryScore } from '@/types';

interface CategoryDetailProps {
  categoryScores: CategoryScore[];
}

function getLevel(percentage: number): { label: string; color: string } {
  if (percentage >= 80) return { label: '강점', color: 'text-green-600' };
  if (percentage >= 60) return { label: '보통', color: 'text-yellow-600' };
  return { label: '개선 필요', color: 'text-red-500' };
}

export default function CategoryDetail({ categoryScores }: CategoryDetailProps) {
  const sorted = [...categoryScores].sort((a, b) => b.percentage - a.percentage);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">상세 분석</h3>
      <div className="space-y-4">
        {sorted.map(cs => {
          const level = getLevel(cs.percentage);
          return (
            <div key={cs.category}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-700">{cs.label}</span>
                <span className="flex items-center gap-2 text-sm">
                  <span className={`font-medium ${level.color}`}>{level.label}</span>
                  <span className="text-gray-900 font-semibold">{cs.percentage}%</span>
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    cs.percentage >= 80
                      ? 'bg-green-500'
                      : cs.percentage >= 60
                        ? 'bg-yellow-500'
                        : 'bg-red-400'
                  }`}
                  style={{ width: `${cs.percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
