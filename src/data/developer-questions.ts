import { Question } from '@/types';

export const developerQuestions: Question[] = [
  // 논리적 사고 (8문항)
  { id: 1, testType: 'developer', category: 'logical-thinking', text: '복잡한 문제를 만나면 먼저 구조적으로 분해하여 접근한다.', reverseScored: false },
  { id: 2, testType: 'developer', category: 'logical-thinking', text: '코드를 작성하기 전에 알고리즘을 먼저 설계하는 편이다.', reverseScored: false },
  { id: 3, testType: 'developer', category: 'logical-thinking', text: '논리적 오류를 찾는 것이 어렵게 느껴진다.', reverseScored: true },
  { id: 4, testType: 'developer', category: 'logical-thinking', text: '데이터 흐름을 추적하면서 버그를 찾는 것을 잘한다.', reverseScored: false },
  { id: 5, testType: 'developer', category: 'logical-thinking', text: '조건문과 반복문의 로직을 머릿속으로 쉽게 시뮬레이션할 수 있다.', reverseScored: false },
  { id: 6, testType: 'developer', category: 'logical-thinking', text: '시스템의 인과관계를 파악하는 것을 즐긴다.', reverseScored: false },
  { id: 7, testType: 'developer', category: 'logical-thinking', text: '추상적인 개념을 구체적인 구조로 표현하는 데 어려움이 없다.', reverseScored: false },
  { id: 8, testType: 'developer', category: 'logical-thinking', text: '수학적/논리적 퍼즐을 푸는 것을 좋아한다.', reverseScored: false },

  // 문제 해결 (8문항)
  { id: 9, testType: 'developer', category: 'problem-solving', text: '에러 메시지를 보면 원인을 빠르게 추론할 수 있다.', reverseScored: false },
  { id: 10, testType: 'developer', category: 'problem-solving', text: '모르는 기술 문제를 만나면 검색과 문서를 통해 스스로 해결한다.', reverseScored: false },
  { id: 11, testType: 'developer', category: 'problem-solving', text: '문제 해결 시 여러 대안을 비교한 후 최적의 방법을 선택한다.', reverseScored: false },
  { id: 12, testType: 'developer', category: 'problem-solving', text: '예상치 못한 버그가 발생하면 당황하여 진행이 멈추는 편이다.', reverseScored: true },
  { id: 13, testType: 'developer', category: 'problem-solving', text: '복잡한 문제일수록 도전 의욕이 생긴다.', reverseScored: false },
  { id: 14, testType: 'developer', category: 'problem-solving', text: '디버깅할 때 체계적인 방법론을 적용한다.', reverseScored: false },
  { id: 15, testType: 'developer', category: 'problem-solving', text: '성능 문제를 발견하면 프로파일링 도구를 활용하여 분석한다.', reverseScored: false },
  { id: 16, testType: 'developer', category: 'problem-solving', text: '레거시 코드를 개선하는 작업을 기꺼이 한다.', reverseScored: false },

  // 학습 능력 (6문항)
  { id: 17, testType: 'developer', category: 'learning-ability', text: '새로운 프레임워크나 언어를 배우는 것이 즐겁다.', reverseScored: false },
  { id: 18, testType: 'developer', category: 'learning-ability', text: '공식 문서를 읽고 이해하는 데 어려움이 없다.', reverseScored: false },
  { id: 19, testType: 'developer', category: 'learning-ability', text: '기술 트렌드를 꾸준히 따라가는 편이다.', reverseScored: false },
  { id: 20, testType: 'developer', category: 'learning-ability', text: '학습한 내용을 실제 프로젝트에 바로 적용해본다.', reverseScored: false },
  { id: 21, testType: 'developer', category: 'learning-ability', text: '온라인 강의나 튜토리얼보다 직접 코딩하면서 배우는 것을 선호한다.', reverseScored: false },
  { id: 22, testType: 'developer', category: 'learning-ability', text: '새로운 기술을 배우는 데 시간이 오래 걸리는 편이다.', reverseScored: true },

  // 협업/소통 (6문항)
  { id: 23, testType: 'developer', category: 'collaboration', text: '코드 리뷰를 통해 동료와 피드백을 주고받는 것을 좋아한다.', reverseScored: false },
  { id: 24, testType: 'developer', category: 'collaboration', text: '기술적 내용을 비개발자에게 쉽게 설명할 수 있다.', reverseScored: false },
  { id: 25, testType: 'developer', category: 'collaboration', text: '팀 프로젝트에서 다른 사람의 의견을 경청하고 존중한다.', reverseScored: false },
  { id: 26, testType: 'developer', category: 'collaboration', text: '혼자 작업하는 것이 팀으로 작업하는 것보다 효율적이라고 느낀다.', reverseScored: true },
  { id: 27, testType: 'developer', category: 'collaboration', text: '회의에서 적극적으로 의견을 제시하는 편이다.', reverseScored: false },
  { id: 28, testType: 'developer', category: 'collaboration', text: '문서화와 지식 공유를 중요하게 생각한다.', reverseScored: false },

  // 코딩 성향 (6문항)
  { id: 29, testType: 'developer', category: 'coding-preference', text: 'UI/UX를 구현하면서 시각적 결과물을 만드는 것이 즐겁다.', reverseScored: false },
  { id: 30, testType: 'developer', category: 'coding-preference', text: '데이터베이스 설계와 서버 로직 구현을 선호한다.', reverseScored: false },
  { id: 31, testType: 'developer', category: 'coding-preference', text: '프론트엔드와 백엔드를 모두 다루는 것이 재미있다.', reverseScored: false },
  { id: 32, testType: 'developer', category: 'coding-preference', text: '배포 자동화와 인프라 관리에 관심이 있다.', reverseScored: false },
  { id: 33, testType: 'developer', category: 'coding-preference', text: '클린 코드와 아키텍처 설계 원칙을 중시한다.', reverseScored: false },
  { id: 34, testType: 'developer', category: 'coding-preference', text: '사용자의 요구사항을 분석하고 기획하는 과정이 흥미롭다.', reverseScored: false },

  // 스트레스 관리 (6문항)
  { id: 35, testType: 'developer', category: 'stress-management', text: '마감 기한이 다가와도 차분하게 작업할 수 있다.', reverseScored: false },
  { id: 36, testType: 'developer', category: 'stress-management', text: '갑작스러운 요구사항 변경에도 유연하게 대응한다.', reverseScored: false },
  { id: 37, testType: 'developer', category: 'stress-management', text: '업무 압박이 심할 때 집중력이 크게 떨어진다.', reverseScored: true },
  { id: 38, testType: 'developer', category: 'stress-management', text: '야근이나 크런치 상황에서도 코드 품질을 유지한다.', reverseScored: false },
  { id: 39, testType: 'developer', category: 'stress-management', text: '실패를 경험해도 빠르게 회복하고 다시 도전한다.', reverseScored: false },
  { id: 40, testType: 'developer', category: 'stress-management', text: '업무와 개인 생활의 균형을 잘 유지하는 편이다.', reverseScored: false },
];
