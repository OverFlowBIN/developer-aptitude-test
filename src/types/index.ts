export type TestType = 'developer' | 'employee';

export type DeveloperCategory =
  | 'logical-thinking'
  | 'problem-solving'
  | 'learning-ability'
  | 'collaboration'
  | 'coding-preference'
  | 'stress-management';

export type EmployeeCategory =
  | 'leadership'
  | 'communication'
  | 'analytical'
  | 'creativity'
  | 'execution'
  | 'adaptability';

export type DeveloperResultType = 'frontend' | 'backend' | 'fullstack' | 'devops' | 'pm';

export type EmployeeResultType = 'leader' | 'analyst' | 'creator' | 'executor' | 'communicator';

export interface ResultTypeInfo {
  label: string;
  description: string;
  strengths: string[];
  roles: string[];
  growth: string;
  techStack?: string[];
}

export interface Question {
  id: number;
  testType: TestType;
  category: DeveloperCategory | EmployeeCategory;
  text: string;
  reverseScored: boolean;
}

export interface Answer {
  questionId: number;
  score: 1 | 2 | 3 | 4 | 5;
}

export interface UserInfo {
  name: string;
  department?: string;
  experience?: string;
}

export interface CategoryScore {
  category: string;
  label: string;
  score: number;
  maxScore: number;
  percentage: number;
}

export interface TestResult {
  id: string;
  testType: TestType;
  userName: string;
  department: string | null;
  experience: string | null;
  categoryScores: CategoryScore[];
  totalScore: number;
  resultType: string;
  resultLabel: string;
  resultDescription: string;
  createdAt: string;
  consistencyScore?: number;
  consistencyData?: ConsistencyResult;
}

export interface TimingData {
  questionTimings: { questionId: number; durationMs: number }[];
  totalDurationMs: number;
  startedAt: string;
  completedAt: string;
}

export interface ConsistencyMetrics {
  sameResponseRate: number;
  longestStreak: number;
  reverseConsistencyScore: number;
  averageTimePerQuestion: number;
  timingSuspicious: boolean;
  categoryConsistencies: { category: string; label: string; score: number; hasReverseItems: boolean }[];
}

export interface ConsistencyResult {
  overallScore: number;
  level: 'high' | 'medium' | 'low';
  levelLabel: string;
  metrics: ConsistencyMetrics;
}

export interface TestResultListItem {
  id: string;
  userName: string;
  testType: TestType;
  totalScore: number;
  resultLabel: string;
  createdAt: string;
}
