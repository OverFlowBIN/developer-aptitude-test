import { Question } from '@/types';

export const employeeQuestions: Question[] = [
  // 리더십 (10문항)
  { id: 1, testType: 'employee', category: 'leadership', text: '팀의 목표를 설정하고 방향을 제시하는 역할을 맡는 것이 편하다.', reverseScored: false },
  { id: 2, testType: 'employee', category: 'leadership', text: '어려운 결정을 내려야 할 때 주저하지 않는다.', reverseScored: false },
  { id: 3, testType: 'employee', category: 'leadership', text: '팀원들의 성장을 위해 시간을 투자하는 것이 가치 있다고 생각한다.', reverseScored: false },
  { id: 4, testType: 'employee', category: 'leadership', text: '위기 상황에서 침착하게 팀을 이끌 수 있다.', reverseScored: false },
  { id: 5, testType: 'employee', category: 'leadership', text: '다른 사람에게 업무를 위임하는 것이 어렵게 느껴진다.', reverseScored: true },
  { id: 6, testType: 'employee', category: 'leadership', text: '조직의 비전을 구성원들에게 효과적으로 전달할 수 있다.', reverseScored: false },
  { id: 7, testType: 'employee', category: 'leadership', text: '갈등 상황에서 중재자 역할을 자연스럽게 맡는다.', reverseScored: false },
  { id: 8, testType: 'employee', category: 'leadership', text: '성과에 대해 공정하게 평가하고 피드백을 줄 수 있다.', reverseScored: false },
  { id: 9, testType: 'employee', category: 'leadership', text: '변화를 주도하고 새로운 시도를 장려한다.', reverseScored: false },
  { id: 10, testType: 'employee', category: 'leadership', text: '책임을 회피하기보다 적극적으로 받아들인다.', reverseScored: false },

  // 커뮤니케이션 (10문항)
  { id: 11, testType: 'employee', category: 'communication', text: '상대방의 이야기를 끝까지 경청한 후 의견을 말한다.', reverseScored: false },
  { id: 12, testType: 'employee', category: 'communication', text: '복잡한 내용을 간결하고 명확하게 전달할 수 있다.', reverseScored: false },
  { id: 13, testType: 'employee', category: 'communication', text: '이메일이나 문서 작성 시 논리적으로 구성한다.', reverseScored: false },
  { id: 14, testType: 'employee', category: 'communication', text: '발표나 프레젠테이션이 부담스럽게 느껴진다.', reverseScored: true },
  { id: 15, testType: 'employee', category: 'communication', text: '다양한 부서의 사람들과 원활하게 소통한다.', reverseScored: false },
  { id: 16, testType: 'employee', category: 'communication', text: '비언어적 신호(표정, 분위기)를 잘 읽는 편이다.', reverseScored: false },
  { id: 17, testType: 'employee', category: 'communication', text: '피드백을 줄 때 상대방의 감정을 고려한다.', reverseScored: false },
  { id: 18, testType: 'employee', category: 'communication', text: '회의에서 건설적인 토론을 이끌어낼 수 있다.', reverseScored: false },
  { id: 19, testType: 'employee', category: 'communication', text: '고객이나 외부 파트너와의 소통에 자신감이 있다.', reverseScored: false },
  { id: 20, testType: 'employee', category: 'communication', text: '오해가 생겼을 때 빠르게 해소하려고 노력한다.', reverseScored: false },

  // 분석력 (8문항)
  { id: 21, testType: 'employee', category: 'analytical', text: '데이터를 기반으로 의사결정을 내리는 것을 선호한다.', reverseScored: false },
  { id: 22, testType: 'employee', category: 'analytical', text: '보고서나 자료의 핵심 내용을 빠르게 파악할 수 있다.', reverseScored: false },
  { id: 23, testType: 'employee', category: 'analytical', text: '문제의 근본 원인을 찾기 위해 깊이 파고드는 편이다.', reverseScored: false },
  { id: 24, testType: 'employee', category: 'analytical', text: '숫자나 통계를 다루는 것이 어렵게 느껴진다.', reverseScored: true },
  { id: 25, testType: 'employee', category: 'analytical', text: '여러 정보를 종합하여 패턴을 발견하는 데 능숙하다.', reverseScored: false },
  { id: 26, testType: 'employee', category: 'analytical', text: '객관적인 근거 없이 결정을 내리는 것에 불안감을 느낀다.', reverseScored: false },
  { id: 27, testType: 'employee', category: 'analytical', text: '업무 프로세스의 비효율을 빠르게 발견한다.', reverseScored: false },
  { id: 28, testType: 'employee', category: 'analytical', text: '복잡한 상황을 도표나 차트로 정리하는 것을 좋아한다.', reverseScored: false },

  // 창의성 (8문항)
  { id: 29, testType: 'employee', category: 'creativity', text: '기존 방식에 의문을 제기하고 새로운 방법을 모색한다.', reverseScored: false },
  { id: 30, testType: 'employee', category: 'creativity', text: '브레인스토밍 시 다양한 아이디어를 쉽게 떠올린다.', reverseScored: false },
  { id: 31, testType: 'employee', category: 'creativity', text: '다른 분야의 지식을 업무에 접목시키는 것을 즐긴다.', reverseScored: false },
  { id: 32, testType: 'employee', category: 'creativity', text: '정해진 매뉴얼대로 일하는 것이 더 편하다.', reverseScored: true },
  { id: 33, testType: 'employee', category: 'creativity', text: '문제를 색다른 관점에서 바라보는 편이다.', reverseScored: false },
  { id: 34, testType: 'employee', category: 'creativity', text: '새로운 프로젝트나 사업 아이디어를 자주 구상한다.', reverseScored: false },
  { id: 35, testType: 'employee', category: 'creativity', text: '실패를 두려워하지 않고 실험적인 시도를 한다.', reverseScored: false },
  { id: 36, testType: 'employee', category: 'creativity', text: '영감을 얻기 위해 다양한 경험을 추구한다.', reverseScored: false },

  // 실행력 (8문항)
  { id: 37, testType: 'employee', category: 'execution', text: '계획을 세우면 즉시 실행에 옮기는 편이다.', reverseScored: false },
  { id: 38, testType: 'employee', category: 'execution', text: '마감 기한을 항상 지킨다.', reverseScored: false },
  { id: 39, testType: 'employee', category: 'execution', text: '시작한 일은 끝까지 완수한다.', reverseScored: false },
  { id: 40, testType: 'employee', category: 'execution', text: '일을 미루는 습관이 있는 편이다.', reverseScored: true },
  { id: 41, testType: 'employee', category: 'execution', text: '우선순위를 정하고 중요한 일부터 처리한다.', reverseScored: false },
  { id: 42, testType: 'employee', category: 'execution', text: '동시에 여러 업무를 효과적으로 관리할 수 있다.', reverseScored: false },
  { id: 43, testType: 'employee', category: 'execution', text: '목표를 구체적인 실행 단계로 분해하는 데 능숙하다.', reverseScored: false },
  { id: 44, testType: 'employee', category: 'execution', text: '결과물의 품질에 타협하지 않는다.', reverseScored: false },

  // 적응력 (6문항)
  { id: 45, testType: 'employee', category: 'adaptability', text: '예상치 못한 변화에도 빠르게 적응한다.', reverseScored: false },
  { id: 46, testType: 'employee', category: 'adaptability', text: '새로운 환경이나 팀에 쉽게 녹아든다.', reverseScored: false },
  { id: 47, testType: 'employee', category: 'adaptability', text: '업무 방식이 자주 바뀌면 스트레스를 받는다.', reverseScored: true },
  { id: 48, testType: 'employee', category: 'adaptability', text: '다양한 역할을 수행하는 것에 거부감이 없다.', reverseScored: false },
  { id: 49, testType: 'employee', category: 'adaptability', text: '불확실한 상황에서도 긍정적인 태도를 유지한다.', reverseScored: false },
  { id: 50, testType: 'employee', category: 'adaptability', text: '실패에서 교훈을 얻고 다른 방향으로 빠르게 전환한다.', reverseScored: false },
];
