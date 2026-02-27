import { Answer, Question, CategoryScore, TestType, DeveloperCategory, EmployeeCategory, DeveloperResultType, EmployeeResultType } from '@/types';
import {
  DEVELOPER_CATEGORIES, EMPLOYEE_CATEGORIES,
  DEVELOPER_WEIGHT_MATRIX, EMPLOYEE_WEIGHT_MATRIX,
  DEVELOPER_RESULT_TYPES, EMPLOYEE_RESULT_TYPES,
} from './constants';

export function calculateCategoryScores(
  questions: Question[],
  answers: Answer[],
  testType: TestType
): CategoryScore[] {
  const answerMap = new Map(answers.map(a => [a.questionId, a.score]));
  const categories = testType === 'developer' ? DEVELOPER_CATEGORIES : EMPLOYEE_CATEGORIES;
  const categoryGroups = new Map<string, { scores: number[]; maxScores: number[] }>();

  for (const [cat] of Object.entries(categories)) {
    categoryGroups.set(cat, { scores: [], maxScores: [] });
  }

  for (const q of questions) {
    const raw = answerMap.get(q.id);
    if (raw === undefined) continue;
    const score = q.reverseScored ? 6 - raw : raw;
    const group = categoryGroups.get(q.category);
    if (group) {
      group.scores.push(score);
      group.maxScores.push(5);
    }
  }

  return Object.entries(categories).map(([cat, label]) => {
    const group = categoryGroups.get(cat)!;
    const score = group.scores.reduce((a, b) => a + b, 0);
    const maxScore = group.maxScores.reduce((a, b) => a + b, 0);
    const percentage = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
    return { category: cat, label, score, maxScore, percentage };
  });
}

export function classifyDeveloperType(
  categoryScores: CategoryScore[]
): { type: DeveloperResultType; label: string; description: string } {
  const scoreMap = new Map(categoryScores.map(cs => [cs.category, cs.percentage]));
  const resultTypes: DeveloperResultType[] = ['frontend', 'backend', 'fullstack', 'devops', 'pm'];

  let bestType: DeveloperResultType = 'fullstack';
  let bestScore = -1;

  for (const rt of resultTypes) {
    let weightedSum = 0;
    for (const [cat, weights] of Object.entries(DEVELOPER_WEIGHT_MATRIX)) {
      const pct = scoreMap.get(cat) || 0;
      weightedSum += pct * weights[rt];
    }
    if (weightedSum > bestScore) {
      bestScore = weightedSum;
      bestType = rt;
    }
  }

  const info = DEVELOPER_RESULT_TYPES[bestType];
  return { type: bestType, label: info.label, description: info.description };
}

export function classifyEmployeeType(
  categoryScores: CategoryScore[]
): { type: EmployeeResultType; label: string; description: string } {
  const scoreMap = new Map(categoryScores.map(cs => [cs.category, cs.percentage]));
  const resultTypes: EmployeeResultType[] = ['leader', 'analyst', 'creator', 'executor', 'communicator'];

  let bestType: EmployeeResultType = 'executor';
  let bestScore = -1;

  for (const rt of resultTypes) {
    let weightedSum = 0;
    for (const [cat, weights] of Object.entries(EMPLOYEE_WEIGHT_MATRIX)) {
      const pct = scoreMap.get(cat) || 0;
      weightedSum += pct * weights[rt];
    }
    if (weightedSum > bestScore) {
      bestScore = weightedSum;
      bestType = rt;
    }
  }

  const info = EMPLOYEE_RESULT_TYPES[bestType];
  return { type: bestType, label: info.label, description: info.description };
}

export function calculateTotalScore(categoryScores: CategoryScore[]): number {
  if (categoryScores.length === 0) return 0;
  const avg = categoryScores.reduce((sum, cs) => sum + cs.percentage, 0) / categoryScores.length;
  return Math.round(avg);
}
