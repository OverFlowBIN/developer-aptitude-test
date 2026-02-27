import { Answer, Question, TimingData, ConsistencyMetrics, ConsistencyResult } from '@/types';
import { DEVELOPER_CATEGORIES, EMPLOYEE_CATEGORIES } from './constants';
import { TestType } from '@/types';

interface SameResponseResult {
  rate: number;
  longestStreak: number;
  score: number;
}

export function detectSameResponsePattern(answers: Answer[]): SameResponseResult {
  if (answers.length === 0) return { rate: 0, longestStreak: 0, score: 100 };

  // Count frequency of each score
  const freq = new Map<number, number>();
  for (const a of answers) {
    freq.set(a.score, (freq.get(a.score) || 0) + 1);
  }

  // Most frequent response rate
  let maxFreq = 0;
  freq.forEach((count) => {
    if (count > maxFreq) maxFreq = count;
  });
  const rate = Math.round((maxFreq / answers.length) * 100);

  // Longest consecutive same answer streak
  let longestStreak = 1;
  let currentStreak = 1;
  const sorted = [...answers].sort((a, b) => a.questionId - b.questionId);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i].score === sorted[i - 1].score) {
      currentStreak++;
      if (currentStreak > longestStreak) longestStreak = currentStreak;
    } else {
      currentStreak = 1;
    }
  }

  // Score: rate > 70% = 0, rate > 50% = linear 0-60, rate <= 50% = linear 60-100
  let score: number;
  if (rate > 70) {
    score = 0;
  } else if (rate > 50) {
    score = Math.round(((70 - rate) / 20) * 60);
  } else {
    score = Math.round(60 + ((50 - rate) / 50) * 40);
  }

  return { rate, longestStreak, score };
}

interface ReverseConsistencyResult {
  score: number;
  categoryDetails: { category: string; label: string; score: number; hasReverseItems: boolean }[];
}

export function checkReverseConsistency(
  questions: Question[],
  answers: Answer[],
  testType: TestType
): ReverseConsistencyResult {
  const answerMap = new Map(answers.map(a => [a.questionId, a.score]));
  const categories = testType === 'developer' ? DEVELOPER_CATEGORIES : EMPLOYEE_CATEGORIES;

  const categoryDetails: ReverseConsistencyResult['categoryDetails'] = [];
  const scores: number[] = [];

  for (const [cat, label] of Object.entries(categories)) {
    const catQuestions = questions.filter(q => q.category === cat);
    const forward = catQuestions.filter(q => !q.reverseScored);
    const reverse = catQuestions.filter(q => q.reverseScored);

    if (reverse.length === 0) {
      categoryDetails.push({ category: cat, label, score: 100, hasReverseItems: false });
      continue;
    }

    // Calculate forward average
    let forwardSum = 0;
    let forwardCount = 0;
    for (const q of forward) {
      const s = answerMap.get(q.id);
      if (s !== undefined) { forwardSum += s; forwardCount++; }
    }

    // Calculate reverse average (flipped: 6 - score)
    let reverseSum = 0;
    let reverseCount = 0;
    for (const q of reverse) {
      const s = answerMap.get(q.id);
      if (s !== undefined) { reverseSum += (6 - s); reverseCount++; }
    }

    if (forwardCount === 0 || reverseCount === 0) {
      categoryDetails.push({ category: cat, label, score: 100, hasReverseItems: true });
      continue;
    }

    const forwardAvg = forwardSum / forwardCount;
    const reverseAvg = reverseSum / reverseCount;
    const deviation = Math.abs(forwardAvg - reverseAvg);

    // deviation 0 = 100, deviation 4 = 0 (linear)
    const catScore = Math.round(Math.max(0, Math.min(100, (1 - deviation / 4) * 100)));
    categoryDetails.push({ category: cat, label, score: catScore, hasReverseItems: true });
    scores.push(catScore);
  }

  const overallScore = scores.length > 0
    ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
    : 100;

  return { score: overallScore, categoryDetails };
}

interface TimingResult {
  averageSeconds: number;
  suspicious: boolean;
  score: number;
}

export function checkResponseTiming(timingData: TimingData | undefined): TimingResult {
  if (!timingData || timingData.questionTimings.length === 0) {
    return { averageSeconds: 0, suspicious: false, score: 75 };
  }

  const totalMs = timingData.questionTimings.reduce((sum, t) => sum + t.durationMs, 0);
  const avgMs = totalMs / timingData.questionTimings.length;
  const avgSeconds = avgMs / 1000;

  let score: number;
  let suspicious = false;

  if (avgSeconds < 2) {
    score = 0;
    suspicious = true;
  } else if (avgSeconds < 3) {
    score = 50;
    suspicious = true;
  } else if (avgSeconds < 5) {
    score = 75;
  } else {
    score = 100;
  }

  return { averageSeconds: Math.round(avgSeconds * 10) / 10, suspicious, score };
}

export function calculateOverallConsistency(
  questions: Question[],
  answers: Answer[],
  testType: TestType,
  timingData?: TimingData
): ConsistencyResult {
  const sameResponse = detectSameResponsePattern(answers);
  const reverseResult = checkReverseConsistency(questions, answers, testType);
  const timing = checkResponseTiming(timingData);

  // Weighted: same response 30%, reverse 40%, timing 30%
  const overallScore = Math.round(
    sameResponse.score * 0.3 +
    reverseResult.score * 0.4 +
    timing.score * 0.3
  );

  let level: ConsistencyResult['level'];
  let levelLabel: string;

  if (overallScore >= 80) {
    level = 'high';
    levelLabel = '높음(신뢰)';
  } else if (overallScore >= 60) {
    level = 'medium';
    levelLabel = '보통';
  } else {
    level = 'low';
    levelLabel = '낮음(재검사 권장)';
  }

  const metrics: ConsistencyMetrics = {
    sameResponseRate: sameResponse.rate,
    longestStreak: sameResponse.longestStreak,
    reverseConsistencyScore: reverseResult.score,
    averageTimePerQuestion: timing.averageSeconds,
    timingSuspicious: timing.suspicious,
    categoryConsistencies: reverseResult.categoryDetails,
  };

  return { overallScore, level, levelLabel, metrics };
}
