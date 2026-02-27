'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Statistics {
  totalCount: number;
  cronbachAlpha: number | null;
  averageScore: number;
  stdDeviation: number;
  averageConsistency: number;
  consistencyDistribution: { high: number; medium: number; low: number };
  scoreDistribution: { range: string; count: number }[];
  byTestType: Record<string, { count: number; averageScore: number; cronbachAlpha: number | null }>;
}

function getAlphaInterpretation(alpha: number | null): { text: string; color: string } {
  if (alpha === null) return { text: '데이터 부족 (30명 이상 필요)', color: 'text-gray-500' };
  if (alpha >= 0.9) return { text: '매우 우수', color: 'text-green-600' };
  if (alpha >= 0.8) return { text: '우수', color: 'text-green-600' };
  if (alpha >= 0.7) return { text: '양호', color: 'text-blue-600' };
  if (alpha >= 0.6) return { text: '보통', color: 'text-yellow-600' };
  return { text: '개선 필요', color: 'text-red-500' };
}

export default function ValidationInfoPage() {
  const [stats, setStats] = useState<Statistics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch('/api/test/statistics');
        if (res.ok) {
          setStats(await res.json());
        }
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  const alphaInfo = stats ? getAlphaInterpretation(stats.cronbachAlpha) : null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      <div>
        <Link href="/" className="text-blue-600 hover:text-blue-700 text-sm">
          &larr; 홈으로
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 mt-2">검사 검증 정보</h1>
        <p className="text-gray-500 mt-1">검사의 신뢰도와 타당도 검증 방법에 대한 안내입니다.</p>
      </div>

      {/* Section 1: 검사 신뢰도 분석 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">검사 신뢰도 분석</h2>

        {loading ? (
          <div className="animate-pulse space-y-3">
            <div className="h-4 bg-gray-200 rounded w-48" />
            <div className="h-4 bg-gray-200 rounded w-64" />
          </div>
        ) : stats ? (
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-xl">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-sm font-medium text-gray-600">크론바흐 알파 (Cronbach&apos;s &alpha;)</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-gray-900">
                  {stats.cronbachAlpha !== null ? stats.cronbachAlpha.toFixed(3) : '-'}
                </span>
                {alphaInfo && (
                  <span className={`text-sm font-medium ${alphaInfo.color}`}>{alphaInfo.text}</span>
                )}
              </div>
            </div>

            {Object.entries(stats.byTestType).length > 0 && (
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-gray-700">검사 유형별</h4>
                {Object.entries(stats.byTestType).map(([type, data]) => {
                  const info = getAlphaInterpretation(data.cronbachAlpha);
                  return (
                    <div key={type} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-700">
                        {type === 'developer' ? '개발자 적성검사' : '임직원 적성검사'}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-900">
                          {data.cronbachAlpha !== null ? data.cronbachAlpha.toFixed(3) : '-'}
                        </span>
                        <span className={`text-xs ${info.color}`}>{info.text}</span>
                        <span className="text-xs text-gray-400">(N={data.count})</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="text-sm text-gray-500 space-y-1">
              <p><strong>해석 기준:</strong></p>
              <ul className="list-disc list-inside space-y-0.5 text-xs">
                <li>&alpha; &ge; 0.9: 매우 우수한 내적 일관성</li>
                <li>0.8 &le; &alpha; &lt; 0.9: 우수한 내적 일관성</li>
                <li>0.7 &le; &alpha; &lt; 0.8: 양호한 내적 일관성 (연구 목적 적합)</li>
                <li>0.6 &le; &alpha; &lt; 0.7: 보통 (탐색적 연구에서 허용)</li>
                <li>&alpha; &lt; 0.6: 내적 일관성이 낮아 문항 수정 필요</li>
              </ul>
            </div>
          </div>
        ) : (
          <p className="text-gray-500 text-sm">통계 데이터를 불러올 수 없습니다.</p>
        )}
      </div>

      {/* Section 2: 검사 통계 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">검사 통계</h2>

        {loading ? (
          <div className="animate-pulse space-y-3">
            <div className="h-4 bg-gray-200 rounded w-32" />
            <div className="h-4 bg-gray-200 rounded w-48" />
          </div>
        ) : stats ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-gray-50 rounded-xl text-center">
                <div className="text-2xl font-bold text-gray-900">{stats.totalCount}</div>
                <div className="text-xs text-gray-500">총 응시자</div>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl text-center">
                <div className="text-2xl font-bold text-gray-900">{stats.averageScore}</div>
                <div className="text-xs text-gray-500">평균 점수</div>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl text-center">
                <div className="text-2xl font-bold text-gray-900">{stats.stdDeviation}</div>
                <div className="text-xs text-gray-500">표준편차</div>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl text-center">
                <div className="text-2xl font-bold text-gray-900">{stats.averageConsistency}</div>
                <div className="text-xs text-gray-500">평균 일관성</div>
              </div>
            </div>

            {/* Score distribution */}
            {stats.scoreDistribution.length > 0 && stats.totalCount > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">점수 분포</h4>
                <div className="space-y-1.5">
                  {stats.scoreDistribution.map((bucket) => {
                    const pct = stats.totalCount > 0 ? Math.round((bucket.count / stats.totalCount) * 100) : 0;
                    return (
                      <div key={bucket.range} className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 w-14">{bucket.range}</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className="h-2 rounded-full bg-blue-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-600 w-16 text-right">{bucket.count}명 ({pct}%)</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Consistency distribution */}
            {(stats.consistencyDistribution.high + stats.consistencyDistribution.medium + stats.consistencyDistribution.low) > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">응답 일관성 등급 분포</h4>
                <div className="flex gap-3">
                  <div className="flex-1 p-3 bg-green-50 rounded-lg text-center">
                    <div className="text-lg font-bold text-green-700">{stats.consistencyDistribution.high}</div>
                    <div className="text-xs text-green-600">높음</div>
                  </div>
                  <div className="flex-1 p-3 bg-yellow-50 rounded-lg text-center">
                    <div className="text-lg font-bold text-yellow-700">{stats.consistencyDistribution.medium}</div>
                    <div className="text-xs text-yellow-600">보통</div>
                  </div>
                  <div className="flex-1 p-3 bg-red-50 rounded-lg text-center">
                    <div className="text-lg font-bold text-red-700">{stats.consistencyDistribution.low}</div>
                    <div className="text-xs text-red-600">낮음</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <p className="text-gray-500 text-sm">통계 데이터를 불러올 수 없습니다.</p>
        )}
      </div>

      {/* Section 3: 외부 타당도 검증 방법 안내 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">외부 타당도 검증 방법 안내</h2>
        <p className="text-sm text-gray-500 mb-6">
          본 검사의 결과가 실제로 측정하고자 하는 것을 정확히 측정하는지 확인하기 위한 외부 검증 방법론입니다.
        </p>

        <div className="space-y-6">
          {/* 준거 타당도 */}
          <div>
            <h3 className="text-base font-semibold text-gray-800 mb-2">1. 준거 타당도 (Criterion Validity)</h3>
            <div className="text-sm text-gray-600 space-y-1.5">
              <p>검사 결과와 실제 직무 성과 간의 상관관계를 분석합니다.</p>
              <ul className="list-disc list-inside space-y-1 text-gray-500">
                <li><strong>동시 타당도 (Concurrent)</strong>: 현재 직무 성과 평가와 검사 점수의 상관 분석. 상관계수 r &ge; 0.3이면 유의미.</li>
                <li><strong>예측 타당도 (Predictive)</strong>: 입사 시 검사 → 6~12개월 후 성과와 비교. 채용 도구로 활용 시 필수.</li>
              </ul>
            </div>
          </div>

          {/* 구인 타당도 */}
          <div>
            <h3 className="text-base font-semibold text-gray-800 mb-2">2. 구인 타당도 (Construct Validity)</h3>
            <div className="text-sm text-gray-600 space-y-1.5">
              <p>검사가 측정하고자 하는 심리적 구인을 적절히 측정하는지 확인합니다.</p>
              <ul className="list-disc list-inside space-y-1 text-gray-500">
                <li><strong>Big Five 성격 검사</strong>와의 수렴/변별 타당도 분석 (NEO-PI-R 등)</li>
                <li><strong>Holland RIASEC 직업 흥미 검사</strong>와의 상관 분석</li>
                <li>MBTI는 재검사 신뢰도와 이론적 근거가 취약하여 비교 기준으로 비권장</li>
              </ul>
            </div>
          </div>

          {/* 내용 타당도 */}
          <div>
            <h3 className="text-base font-semibold text-gray-800 mb-2">3. 내용 타당도 (Content Validity)</h3>
            <div className="text-sm text-gray-600 space-y-1.5">
              <p>문항이 측정 영역을 적절히 대표하는지 전문가 패널이 검토합니다.</p>
              <ul className="list-disc list-inside space-y-1 text-gray-500">
                <li>해당 분야 전문가 5~10명의 CVR (Content Validity Ratio) 산출</li>
                <li>CVR &ge; 0.62 (5명 기준) ~ 0.29 (40명 기준)이면 유의미</li>
                <li>각 문항이 해당 범주를 적절히 측정하는지 평가</li>
              </ul>
            </div>
          </div>

          {/* 요인분석 */}
          <div>
            <h3 className="text-base font-semibold text-gray-800 mb-2">4. 요인분석 (Factor Analysis)</h3>
            <div className="text-sm text-gray-600 space-y-1.5">
              <p>검사의 범주 구조가 통계적으로 지지되는지 검증합니다.</p>
              <ul className="list-disc list-inside space-y-1 text-gray-500">
                <li><strong>탐색적 요인분석 (EFA)</strong>: 데이터에서 자연스러운 요인 구조 탐색. N &ge; 200 권장.</li>
                <li><strong>확인적 요인분석 (CFA)</strong>: 6개 범주 모델의 적합도 검증. CFI &ge; 0.90, RMSEA &le; 0.08 기준.</li>
                <li>요인 적재량 &ge; 0.40이면 해당 문항이 범주에 적합</li>
              </ul>
            </div>
          </div>

          {/* 문항반응이론 */}
          <div>
            <h3 className="text-base font-semibold text-gray-800 mb-2">5. 문항반응이론 (IRT)</h3>
            <div className="text-sm text-gray-600 space-y-1.5">
              <p>개별 문항의 측정 특성을 분석합니다.</p>
              <ul className="list-disc list-inside space-y-1 text-gray-500">
                <li><strong>Rasch 모델</strong> (1PL) 또는 Graded Response Model (GRM) 적용</li>
                <li>문항 난이도와 변별도 파라미터 추정</li>
                <li>검사 정보 함수를 통한 측정 정밀도 평가</li>
                <li>부적합 문항 식별 및 수정/교체</li>
              </ul>
            </div>
          </div>

          {/* 차별기능분석 */}
          <div>
            <h3 className="text-base font-semibold text-gray-800 mb-2">6. 차별기능분석 (DIF)</h3>
            <div className="text-sm text-gray-600 space-y-1.5">
              <p>인구통계학적 집단 간 문항의 공정성을 검증합니다.</p>
              <ul className="list-disc list-inside space-y-1 text-gray-500">
                <li>성별, 연령, 경력 등 집단 간 동일 능력 수준에서의 응답 차이 분석</li>
                <li>Mantel-Haenszel 방법 또는 로지스틱 회귀 DIF 분석</li>
                <li>DIF가 유의한 문항은 편향 가능성이 있어 수정 필요</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center pb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
        >
          &larr; 홈으로 돌아가기
        </Link>
      </div>
    </div>
  );
}
