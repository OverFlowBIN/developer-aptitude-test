import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

interface RowData {
  id: string;
  test_type: string;
  answers: string;
  category_scores: string;
  total_score: number;
  consistency_score: number | null;
  consistency_data: string | null;
}

function calculateCronbachAlpha(itemScores: number[][]): number | null {
  const n = itemScores.length; // number of respondents
  if (n < 30) return null;

  const k = itemScores[0]?.length || 0; // number of items
  if (k < 2) return null;

  // Calculate item variances
  const itemVariances: number[] = [];
  for (let j = 0; j < k; j++) {
    const values = itemScores.map(row => row[j]);
    const mean = values.reduce((a, b) => a + b, 0) / n;
    const variance = values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / n;
    itemVariances.push(variance);
  }

  // Calculate total score variance
  const totalScores = itemScores.map(row => row.reduce((a, b) => a + b, 0));
  const totalMean = totalScores.reduce((a, b) => a + b, 0) / n;
  const totalVariance = totalScores.reduce((sum, v) => sum + (v - totalMean) ** 2, 0) / n;

  if (totalVariance === 0) return null;

  const sumItemVariances = itemVariances.reduce((a, b) => a + b, 0);

  // Cronbach's alpha = (k / (k-1)) * (1 - sum(item variances) / total variance)
  const alpha = (k / (k - 1)) * (1 - sumItemVariances / totalVariance);

  return Math.round(alpha * 1000) / 1000;
}

export async function GET() {
  try {
    const db = getDb();

    const rows = db.prepare(
      'SELECT id, test_type, answers, category_scores, total_score, consistency_score, consistency_data FROM test_results ORDER BY created_at DESC'
    ).all() as RowData[];

    const totalCount = rows.length;
    if (totalCount === 0) {
      return NextResponse.json({
        totalCount: 0,
        cronbachAlpha: null,
        averageScore: 0,
        stdDeviation: 0,
        averageConsistency: 0,
        consistencyDistribution: { high: 0, medium: 0, low: 0 },
        scoreDistribution: [],
        byTestType: {},
      });
    }

    // Total scores
    const scores = rows.map(r => r.total_score);
    const avgScore = Math.round(scores.reduce((a, b) => a + b, 0) / totalCount);
    const stdDev = Math.round(
      Math.sqrt(scores.reduce((sum, s) => sum + (s - avgScore) ** 2, 0) / totalCount) * 10
    ) / 10;

    // Consistency distribution
    const consistencyDist = { high: 0, medium: 0, low: 0 };
    let consistencySum = 0;
    let consistencyCount = 0;
    for (const row of rows) {
      if (row.consistency_data) {
        try {
          const data = JSON.parse(row.consistency_data);
          if (data.level === 'high') consistencyDist.high++;
          else if (data.level === 'medium') consistencyDist.medium++;
          else consistencyDist.low++;
        } catch { /* skip */ }
      }
      if (row.consistency_score != null) {
        consistencySum += row.consistency_score;
        consistencyCount++;
      }
    }
    const avgConsistency = consistencyCount > 0
      ? Math.round(consistencySum / consistencyCount)
      : 0;

    // Score distribution (0-20, 21-40, 41-60, 61-80, 81-100)
    const scoreBuckets = [
      { range: '0-20', count: 0 },
      { range: '21-40', count: 0 },
      { range: '41-60', count: 0 },
      { range: '61-80', count: 0 },
      { range: '81-100', count: 0 },
    ];
    for (const s of scores) {
      if (s <= 20) scoreBuckets[0].count++;
      else if (s <= 40) scoreBuckets[1].count++;
      else if (s <= 60) scoreBuckets[2].count++;
      else if (s <= 80) scoreBuckets[3].count++;
      else scoreBuckets[4].count++;
    }

    // Cronbach's alpha: build item score matrix per test type
    const byType: Record<string, { rows: RowData[]; alpha: number | null }> = {};
    for (const row of rows) {
      if (!byType[row.test_type]) {
        byType[row.test_type] = { rows: [], alpha: null };
      }
      byType[row.test_type].rows.push(row);
    }

    for (const [type, data] of Object.entries(byType)) {
      const itemScoreMatrix: number[][] = [];
      for (const row of data.rows) {
        try {
          const answers = JSON.parse(row.answers) as { questionId: number; score: number }[];
          const sorted = [...answers].sort((a, b) => a.questionId - b.questionId);
          itemScoreMatrix.push(sorted.map(a => a.score));
        } catch { /* skip */ }
      }

      // Ensure all rows have same length
      if (itemScoreMatrix.length > 0) {
        const expectedLen = itemScoreMatrix[0].length;
        const valid = itemScoreMatrix.filter(row => row.length === expectedLen);
        byType[type].alpha = calculateCronbachAlpha(valid);
      }
    }

    // Overall Cronbach's alpha (combine all if same question count, otherwise per type)
    let overallAlpha: number | null = null;
    const allAlphas = Object.values(byType).map(d => d.alpha).filter((a): a is number => a !== null);
    if (allAlphas.length > 0) {
      overallAlpha = Math.round((allAlphas.reduce((a, b) => a + b, 0) / allAlphas.length) * 1000) / 1000;
    }

    const typeStats: Record<string, { count: number; averageScore: number; cronbachAlpha: number | null }> = {};
    for (const [type, data] of Object.entries(byType)) {
      const typeScores = data.rows.map(r => r.total_score);
      typeStats[type] = {
        count: data.rows.length,
        averageScore: Math.round(typeScores.reduce((a, b) => a + b, 0) / data.rows.length),
        cronbachAlpha: data.alpha,
      };
    }

    return NextResponse.json({
      totalCount,
      cronbachAlpha: overallAlpha,
      averageScore: avgScore,
      stdDeviation: stdDev,
      averageConsistency: avgConsistency,
      consistencyDistribution: consistencyDist,
      scoreDistribution: scoreBuckets,
      byTestType: typeStats,
    });
  } catch (error) {
    console.error('Statistics error:', error);
    return NextResponse.json({ error: '통계 데이터를 불러올 수 없습니다.' }, { status: 500 });
  }
}
