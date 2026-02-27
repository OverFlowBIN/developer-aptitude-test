'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { TestResult } from '@/types';
import ScoreSummary from '@/components/result/ScoreSummary';
import ConsistencyBadge from '@/components/result/ConsistencyBadge';
import RadarChart from '@/components/result/RadarChart';
import CategoryDetail from '@/components/result/CategoryDetail';
import ConsistencyDetail from '@/components/result/ConsistencyDetail';
import ResultDetail from '@/components/result/ResultDetail';
import ResultActions from '@/components/result/ResultActions';

export default function ResultPage() {
  const params = useParams();
  const id = params.id as string;

  const [result, setResult] = useState<TestResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchResult() {
      try {
        const res = await fetch(`/api/test/result/${id}`);
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || '결과를 불러올 수 없습니다.');
        }
        const data = await res.json();
        setResult(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : '오류가 발생했습니다.');
      } finally {
        setLoading(false);
      }
    }
    fetchResult();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-48 mx-auto mb-4" />
          <div className="h-4 bg-gray-200 rounded w-32 mx-auto" />
        </div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">오류</h2>
        <p className="text-gray-500">{error || '결과를 찾을 수 없습니다.'}</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      <ScoreSummary result={result} />
      <ResultDetail resultType={result.resultType} testType={result.testType} />
      {result.consistencyData && (
        <div className="flex justify-center">
          <ConsistencyBadge consistencyData={result.consistencyData} />
        </div>
      )}
      <RadarChart categoryScores={result.categoryScores} />
      <CategoryDetail categoryScores={result.categoryScores} />
      {result.consistencyData && (
        <ConsistencyDetail consistencyData={result.consistencyData} />
      )}
      <ResultActions />
    </div>
  );
}
