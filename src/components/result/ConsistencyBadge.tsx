import { ConsistencyResult } from '@/types';

interface ConsistencyBadgeProps {
  consistencyData: ConsistencyResult;
}

const LEVEL_STYLES = {
  high: 'bg-green-50 text-green-700 border-green-200',
  medium: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  low: 'bg-red-50 text-red-700 border-red-200',
};

export default function ConsistencyBadge({ consistencyData }: ConsistencyBadgeProps) {
  const style = LEVEL_STYLES[consistencyData.level];

  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium ${style}`}>
      <span>응답 신뢰도:</span>
      <span className="font-bold">{consistencyData.overallScore}점</span>
      <span>-</span>
      <span>{consistencyData.levelLabel}</span>
    </div>
  );
}
