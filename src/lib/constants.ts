import { DeveloperCategory, EmployeeCategory, DeveloperResultType, EmployeeResultType, ResultTypeInfo } from '@/types';

export const DEVELOPER_CATEGORIES: Record<DeveloperCategory, string> = {
  'logical-thinking': '논리적 사고',
  'problem-solving': '문제 해결',
  'learning-ability': '학습 능력',
  'collaboration': '협업/소통',
  'coding-preference': '코딩 성향',
  'stress-management': '스트레스 관리',
};

export const EMPLOYEE_CATEGORIES: Record<EmployeeCategory, string> = {
  'leadership': '리더십',
  'communication': '커뮤니케이션',
  'analytical': '분석력',
  'creativity': '창의성',
  'execution': '실행력',
  'adaptability': '적응력',
};

export const DEVELOPER_RESULT_TYPES: Record<DeveloperResultType, ResultTypeInfo> = {
  frontend: {
    label: '프론트엔드형',
    description: '사용자 경험과 인터페이스 구현에 강점을 보이는 유형입니다. 시각적 표현력이 뛰어나고, 사용자 관점에서 문제를 바라보는 능력이 탁월합니다. UI/UX에 대한 감각이 좋으며, 새로운 프레임워크와 디자인 트렌드에 대한 학습 의욕이 높습니다.',
    strengths: ['UI/UX 설계 감각', '사용자 관점 문제 해결', '디자인-개발 브릿지 역할', '인터랙션 구현력', '새로운 프레임워크 빠른 습득'],
    roles: ['프론트엔드 개발자', 'UI 엔지니어', '디자인 시스템 개발자', '웹 퍼블리셔'],
    growth: '백엔드 기초와 API 설계를 이해하면 제품 전체를 아우르는 시니어 엔지니어로 성장할 수 있습니다. 성능 최적화와 접근성(a11y) 전문성을 키워보세요.',
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Figma'],
  },
  backend: {
    label: '백엔드형',
    description: '시스템 설계와 데이터 처리에 강점을 보이는 유형입니다. 논리적 사고력이 뛰어나고, 복잡한 비즈니스 로직을 체계적으로 구현하는 능력이 있습니다. 안정성과 성능 최적화에 관심이 많으며, 데이터베이스 설계와 API 아키텍처에 강합니다.',
    strengths: ['시스템 아키텍처 설계', '데이터 모델링', '복잡한 비즈니스 로직 구현', '성능 최적화', '보안 설계'],
    roles: ['백엔드 개발자', '데이터 엔지니어', '시스템 아키텍트', 'API 개발자'],
    growth: '프론트엔드 기술과 사용자 경험에 대한 이해를 넓히면 기술 리드로 성장할 수 있습니다. 대규모 분산 시스템 설계 경험을 쌓아보세요.',
    techStack: ['Node.js', 'Python', 'PostgreSQL', 'Redis', 'Docker'],
  },
  fullstack: {
    label: '풀스택형',
    description: '프론트엔드와 백엔드 모두에 균형 잡힌 역량을 가진 유형입니다. 전체 시스템을 조망하는 능력이 뛰어나고, 빠른 프로토타이핑과 제품 개발에 적합합니다. 다양한 기술 스택을 빠르게 습득하며, 유연한 문제 해결 접근법을 가지고 있습니다.',
    strengths: ['전체 시스템 조망 능력', '빠른 프로토타이핑', '다양한 기술 스택 적응력', '제품 중심 사고', '독립적 기능 개발'],
    roles: ['풀스택 개발자', '스타트업 초기 멤버', 'MVP 개발자', '기술 공동창업자'],
    growth: '특정 분야(프론트엔드 또는 백엔드)의 깊이를 더하면 시니어 아키텍트로 성장할 수 있습니다. 시스템 설계와 확장성에 대한 경험을 쌓아보세요.',
    techStack: ['Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS'],
  },
  devops: {
    label: 'DevOps형',
    description: '인프라 자동화와 시스템 안정성에 강점을 보이는 유형입니다. 배포 파이프라인 구축과 모니터링에 관심이 많으며, 프로세스 개선을 통해 팀 생산성을 높이는 역할에 적합합니다. 스트레스 관리 능력이 좋고 꼼꼼한 성향입니다.',
    strengths: ['인프라 자동화', 'CI/CD 파이프라인 구축', '모니터링 및 장애 대응', '프로세스 개선', '안정적 운영 환경 구축'],
    roles: ['DevOps 엔지니어', 'SRE', '클라우드 아키텍트', '플랫폼 엔지니어'],
    growth: '개발 경험을 함께 쌓으면 개발과 운영을 아우르는 플랫폼 리드로 성장할 수 있습니다. 보안(DevSecOps)과 비용 최적화 역량을 키워보세요.',
    techStack: ['Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'AWS/GCP'],
  },
  pm: {
    label: 'PM형',
    description: '프로젝트 관리와 팀 커뮤니케이션에 강점을 보이는 유형입니다. 기술적 이해를 바탕으로 비즈니스 요구사항을 효과적으로 전달하고, 이해관계자 간 소통을 원활하게 합니다. 일정 관리와 우선순위 결정 능력이 뛰어납니다.',
    strengths: ['이해관계자 소통', '요구사항 분석 및 기획', '일정 관리와 우선순위 결정', '기술-비즈니스 브릿지', '팀 조율 및 갈등 관리'],
    roles: ['프로젝트 매니저', '프로덕트 매니저', '기술 기획자', '스크럼 마스터'],
    growth: '데이터 분석 역량과 기술적 깊이를 더하면 CPO(Chief Product Officer)로 성장할 수 있습니다. 사용자 리서치와 A/B 테스트 방법론을 익혀보세요.',
    techStack: ['Jira', 'Figma', 'SQL', 'Google Analytics'],
  },
};

export const EMPLOYEE_RESULT_TYPES: Record<EmployeeResultType, ResultTypeInfo> = {
  leader: {
    label: '리더형',
    description: '팀을 이끌고 방향을 제시하는 데 강점을 보이는 유형입니다. 의사결정이 빠르고, 구성원들에게 동기부여를 잘 합니다. 비전을 설정하고 목표 달성을 위해 조직을 이끄는 역할에 적합합니다.',
    strengths: ['비전 설정', '의사결정', '동기부여', '위기 관리', '조직 관리'],
    roles: ['팀장', '부서장', '프로젝트 리더', '경영 관리자'],
    growth: '구성원의 성장을 이끄는 코칭 리더십과 데이터 기반 의사결정 역량을 키우면 더 넓은 조직을 이끄는 임원으로 성장할 수 있습니다.',
  },
  analyst: {
    label: '분석형',
    description: '데이터와 정보를 체계적으로 분석하는 데 강점을 보이는 유형입니다. 논리적이고 객관적인 판단력이 뛰어나며, 복잡한 문제의 핵심을 파악하는 능력이 있습니다. 전략 수립과 의사결정 지원 역할에 적합합니다.',
    strengths: ['데이터 기반 의사결정', '전략 수립', '문제 진단', '패턴 인식', '논리적 보고'],
    roles: ['전략 기획', '데이터 분석가', '경영 컨설턴트', '리서처'],
    growth: '분석 결과를 설득력 있게 전달하는 커뮤니케이션 능력과 실행력을 키우면 전략 리더로 성장할 수 있습니다.',
  },
  creator: {
    label: '크리에이터형',
    description: '새로운 아이디어를 발굴하고 혁신을 추구하는 유형입니다. 창의적 사고력이 뛰어나며, 기존 방식에 얽매이지 않는 유연한 사고를 합니다. 기획, 마케팅, 디자인 등 창의적 역할에 적합합니다.',
    strengths: ['아이디어 발굴', '혁신적 사고', '트렌드 포착', '실험 정신', '다학제 융합'],
    roles: ['기획자', '마케터', '브랜드 매니저', '콘텐츠 크리에이터'],
    growth: '아이디어를 구체적인 실행 계획으로 전환하는 능력과 데이터 분석 역량을 키우면 크리에이티브 디렉터로 성장할 수 있습니다.',
  },
  executor: {
    label: '실행형',
    description: '계획을 실제 행동으로 옮기는 데 강점을 보이는 유형입니다. 실행력과 추진력이 뛰어나며, 목표를 향해 꾸준히 전진합니다. 프로젝트 실행, 운영 관리 등 실무 중심의 역할에 적합합니다.',
    strengths: ['목표 달성', '시간 관리', '품질 관리', '멀티태스킹', '체계적 업무 수행'],
    roles: ['운영 관리자', '프로젝트 실무자', '품질 관리자', '사업 추진 담당'],
    growth: '전략적 사고와 팀 리더십을 키우면 실행력을 갖춘 리더로 성장할 수 있습니다. 우선순위 판단과 위임 능력을 개발해보세요.',
  },
  communicator: {
    label: '소통형',
    description: '사람들과의 관계를 원활하게 유지하는 데 강점을 보이는 유형입니다. 공감 능력이 뛰어나고, 갈등 해결과 협상에 능합니다. 고객 관리, HR, 영업 등 대인 관계 중심의 역할에 적합합니다.',
    strengths: ['경청과 공감', '갈등 해결', '네트워킹', '협상력', '팀 분위기 조성'],
    roles: ['HR 담당자', '고객 관리', '영업 담당', '교육 담당자'],
    growth: '데이터 분석과 전략적 사고를 더하면 조직문화를 설계하는 CHRO로 성장할 수 있습니다. 조직개발(OD) 방법론을 익혀보세요.',
  },
};

// 개발자 유형 분류 가중치 매트릭스
export const DEVELOPER_WEIGHT_MATRIX: Record<DeveloperCategory, Record<DeveloperResultType, number>> = {
  'logical-thinking':   { frontend: 0.5, backend: 1.0, fullstack: 0.8, devops: 0.8, pm: 0.6 },
  'problem-solving':    { frontend: 0.7, backend: 1.0, fullstack: 0.9, devops: 0.9, pm: 0.5 },
  'learning-ability':   { frontend: 0.8, backend: 0.7, fullstack: 1.0, devops: 0.8, pm: 0.6 },
  'collaboration':      { frontend: 0.7, backend: 0.4, fullstack: 0.6, devops: 0.5, pm: 1.0 },
  'coding-preference':  { frontend: 0.8, backend: 0.8, fullstack: 0.9, devops: 0.7, pm: 0.3 },
  'stress-management':  { frontend: 0.6, backend: 0.6, fullstack: 0.5, devops: 0.7, pm: 0.8 },
};

// 임직원 유형 분류 가중치 매트릭스
export const EMPLOYEE_WEIGHT_MATRIX: Record<EmployeeCategory, Record<EmployeeResultType, number>> = {
  'leadership':     { leader: 1.0, analyst: 0.4, creator: 0.5, executor: 0.6, communicator: 0.7 },
  'communication':  { leader: 0.7, analyst: 0.3, creator: 0.6, executor: 0.5, communicator: 1.0 },
  'analytical':     { leader: 0.5, analyst: 1.0, creator: 0.6, executor: 0.6, communicator: 0.3 },
  'creativity':     { leader: 0.5, analyst: 0.6, creator: 1.0, executor: 0.4, communicator: 0.5 },
  'execution':      { leader: 0.7, analyst: 0.5, creator: 0.4, executor: 1.0, communicator: 0.4 },
  'adaptability':   { leader: 0.6, analyst: 0.5, creator: 0.7, executor: 0.6, communicator: 0.6 },
};

export const EXPERIENCE_OPTIONS = [
  '학생/취업준비',
  '1년 미만',
  '1~3년',
  '3~5년',
  '5~10년',
  '10년 이상',
];
