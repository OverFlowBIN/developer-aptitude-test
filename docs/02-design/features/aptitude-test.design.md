# Design: Developer & Employee Aptitude Test

> Feature: aptitude-test
> Created: 2026-02-23
> Plan Reference: docs/01-plan/features/aptitude-test.plan.md

---

## 1. Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Client (Browser)                      │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────┐  │
│  │ HomePage  │ │ TestPage │ │ResultPage│ │ AdminPage │  │
│  └──────────┘ └────┬─────┘ └────┬─────┘ └─────┬─────┘  │
│                     │            │              │        │
│              ┌──────┴────────────┴──────────────┴──┐    │
│              │         React State (useState)       │    │
│              └──────────────────┬───────────────────┘    │
└─────────────────────────────────┼────────────────────────┘
                                  │ fetch API
┌─────────────────────────────────┼────────────────────────┐
│                    Server (Next.js API Routes)           │
│  ┌──────────────┐  ┌───────────────┐  ┌──────────────┐  │
│  │ POST /submit  │  │ GET /result/:id│  │ GET /results │  │
│  └──────┬───────┘  └───────┬───────┘  └──────┬───────┘  │
│         └──────────────────┼──────────────────┘          │
│                    ┌───────┴────────┐                    │
│                    │  SQLite (DB)   │                    │
│                    └────────────────┘                    │
└──────────────────────────────────────────────────────────┘
```

## 2. Directory Structure

```
src/
├── app/
│   ├── layout.tsx                  # Root Layout (font, metadata)
│   ├── page.tsx                    # HomePage - 검사 유형 선택
│   ├── test/
│   │   ├── [type]/
│   │   │   └── page.tsx            # TestPage - 검사 진행 (developer|employee)
│   ├── result/
│   │   └── [id]/
│   │       └── page.tsx            # ResultPage - 결과 조회
│   ├── admin/
│   │   └── page.tsx                # AdminPage - 결과 목록
│   └── api/
│       └── test/
│           ├── submit/
│           │   └── route.ts        # POST - 검사 결과 제출
│           ├── result/
│           │   └── [id]/
│           │       └── route.ts    # GET - 결과 조회
│           └── results/
│               └── route.ts        # GET - 결과 목록 (admin)
├── components/
│   ├── test/
│   │   ├── QuestionCard.tsx        # 개별 문항 카드
│   │   ├── ProgressBar.tsx         # 진행률 표시
│   │   ├── TestIntro.tsx           # 검사 시작 전 안내 + 정보 입력
│   │   └── AnswerSelector.tsx      # 5점 리커트 척도 선택 UI
│   ├── result/
│   │   ├── ScoreSummary.tsx        # 종합 점수 + 유형 표시
│   │   ├── RadarChart.tsx          # 레이더 차트 (Recharts wrapper)
│   │   ├── CategoryDetail.tsx      # 영역별 상세 분석
│   │   └── ResultActions.tsx       # 저장/공유/인쇄 버튼
│   └── common/
│       ├── Header.tsx              # 공통 헤더
│       └── Footer.tsx              # 공통 푸터
├── lib/
│   ├── db.ts                       # SQLite 초기화 + 쿼리 헬퍼
│   ├── scoring.ts                  # 점수 계산 + 유형 분류 로직
│   └── constants.ts                # 검사 유형/영역 상수
├── data/
│   ├── developer-questions.ts      # 개발자 검사 문항 (40문항)
│   └── employee-questions.ts       # 임직원 검사 문항 (50문항)
└── types/
    └── index.ts                    # 공통 TypeScript 타입 정의
```

## 3. TypeScript Types

```typescript
// types/index.ts

type TestType = 'developer' | 'employee';

// 개발자 검사 영역
type DeveloperCategory =
  | 'logical-thinking'    // 논리적 사고
  | 'problem-solving'     // 문제 해결
  | 'learning-ability'    // 학습 능력
  | 'collaboration'       // 협업/소통
  | 'coding-preference'   // 코딩 성향
  | 'stress-management';  // 스트레스 관리

// 임직원 검사 영역
type EmployeeCategory =
  | 'leadership'          // 리더십
  | 'communication'       // 커뮤니케이션
  | 'analytical'          // 분석력
  | 'creativity'          // 창의성
  | 'execution'           // 실행력
  | 'adaptability';       // 적응력

// 개발자 결과 유형
type DeveloperResultType =
  | 'frontend'    // 프론트엔드형
  | 'backend'     // 백엔드형
  | 'fullstack'   // 풀스택형
  | 'devops'      // DevOps형
  | 'pm';         // PM형

// 임직원 결과 유형
type EmployeeResultType =
  | 'leader'      // 리더형
  | 'analyst'     // 분석형
  | 'creator'     // 크리에이터형
  | 'executor'    // 실행형
  | 'communicator'; // 소통형

interface Question {
  id: number;
  testType: TestType;
  category: DeveloperCategory | EmployeeCategory;
  text: string;
  reverseScored: boolean;  // 역채점 여부
}

interface Answer {
  questionId: number;
  score: 1 | 2 | 3 | 4 | 5;  // 5점 리커트 척도
}

interface UserInfo {
  name: string;
  department?: string;
  experience?: string;
}

interface CategoryScore {
  category: string;
  label: string;         // 한글 이름
  score: number;         // 원점수 합계
  maxScore: number;      // 최대 가능 점수
  percentage: number;    // 백분율 (0-100)
}

interface TestResult {
  id: string;
  testType: TestType;
  userName: string;
  department: string | null;
  experience: string | null;
  categoryScores: CategoryScore[];
  totalScore: number;        // 100점 환산
  resultType: string;        // 유형 분류 코드
  resultLabel: string;       // 유형 한글 이름
  resultDescription: string; // 유형 설명
  createdAt: string;
}
```

## 4. API Endpoints

### 4.1 POST `/api/test/submit`

검사 결과 제출 및 점수 계산.

**Request Body:**
```json
{
  "testType": "developer",
  "userInfo": {
    "name": "홍길동",
    "department": "개발팀",
    "experience": "3년"
  },
  "answers": [
    { "questionId": 1, "score": 4 },
    { "questionId": 2, "score": 5 }
  ]
}
```

**Response (201):**
```json
{
  "id": "uuid-string",
  "resultType": "backend",
  "totalScore": 78
}
```

**처리 로직:**
1. 요청 유효성 검사 (문항 수, 점수 범위)
2. `scoring.ts`로 영역별 점수 계산
3. 유형 분류 알고리즘 실행
4. SQLite에 저장
5. 결과 ID 반환

### 4.2 GET `/api/test/result/[id]`

저장된 결과 조회.

**Response (200):**
```json
{
  "id": "uuid-string",
  "testType": "developer",
  "userName": "홍길동",
  "department": "개발팀",
  "experience": "3년",
  "categoryScores": [
    { "category": "logical-thinking", "label": "논리적 사고", "score": 35, "maxScore": 40, "percentage": 87.5 },
    { "category": "problem-solving", "label": "문제 해결", "score": 30, "maxScore": 40, "percentage": 75 }
  ],
  "totalScore": 78,
  "resultType": "backend",
  "resultLabel": "백엔드형",
  "resultDescription": "시스템 설계와 데이터 처리에 강점을 보이는 유형입니다...",
  "createdAt": "2026-02-23T10:00:00Z"
}
```

### 4.3 GET `/api/test/results`

관리 페이지용 결과 목록.

**Query Params:** `?page=1&limit=20&testType=developer`

**Response (200):**
```json
{
  "results": [
    { "id": "...", "userName": "홍길동", "testType": "developer", "totalScore": 78, "resultLabel": "백엔드형", "createdAt": "..." }
  ],
  "total": 45,
  "page": 1,
  "totalPages": 3
}
```

## 5. Database Schema (SQLite)

```sql
CREATE TABLE IF NOT EXISTS test_results (
  id TEXT PRIMARY KEY,
  test_type TEXT NOT NULL CHECK(test_type IN ('developer', 'employee')),
  user_name TEXT NOT NULL,
  department TEXT,
  experience TEXT,
  answers TEXT NOT NULL,           -- JSON: Answer[]
  category_scores TEXT NOT NULL,   -- JSON: CategoryScore[]
  total_score INTEGER NOT NULL,
  result_type TEXT NOT NULL,
  result_label TEXT NOT NULL,
  result_description TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX idx_test_type ON test_results(test_type);
CREATE INDEX idx_created_at ON test_results(created_at DESC);
```

## 6. Scoring Algorithm

### 6.1 영역별 점수 계산

```
1. 각 문항 응답 (1~5점)
2. 역채점 문항: 점수 = 6 - 응답값
3. 영역별 합산
4. 백분율 환산: (합산 / 최대점수) * 100
```

### 6.2 유형 분류 (개발자)

```
각 영역 백분율 기반 가중 점수 매트릭스:

                  프론트  백엔드  풀스택  DevOps   PM
논리적 사고        0.5     1.0    0.8    0.8     0.6
문제 해결          0.7     1.0    0.9    0.9     0.5
학습 능력          0.8     0.7    1.0    0.8     0.6
협업/소통          0.7     0.4    0.6    0.5     1.0
코딩 성향          직접 매핑 (문항 내 선호도 반영)
스트레스 관리      0.6     0.6    0.5    0.7     0.8

→ 가중합이 가장 높은 유형 = 결과 유형
```

### 6.3 유형 분류 (임직원)

```
                  리더형  분석형  크리에이터  실행형  소통형
리더십             1.0    0.4     0.5       0.6    0.7
커뮤니케이션       0.7    0.3     0.6       0.5    1.0
분석력             0.5    1.0     0.6       0.6    0.3
창의성             0.5    0.6     1.0       0.4    0.5
실행력             0.7    0.5     0.4       1.0    0.4
적응력             0.6    0.5     0.7       0.6    0.6

→ 가중합이 가장 높은 유형 = 결과 유형
```

### 6.4 종합 점수 계산

```
totalScore = round(전체 영역 백분율의 평균)
```

## 7. Component Specifications

### 7.1 HomePage (`/`)

```
┌────────────────────────────────────────┐
│              Header                     │
├────────────────────────────────────────┤
│                                        │
│     🧑‍💻 개발자 & 임직원 적성검사       │
│                                        │
│   나에게 맞는 역할을 찾아보세요          │
│                                        │
│  ┌─────────────┐  ┌─────────────┐     │
│  │ 개발자       │  │ 임직원       │     │
│  │ 적성검사     │  │ 적성검사     │     │
│  │             │  │             │     │
│  │ 40문항      │  │ 50문항      │     │
│  │ ~15분       │  │ ~20분       │     │
│  │             │  │             │     │
│  │ [시작하기]  │  │ [시작하기]  │     │
│  └─────────────┘  └─────────────┘     │
│                                        │
├────────────────────────────────────────┤
│              Footer                     │
└────────────────────────────────────────┘
```

### 7.2 TestPage (`/test/[type]`)

**Phase 1 - Intro (TestIntro)**
```
┌────────────────────────────────────────┐
│  개발자 적성검사                        │
│                                        │
│  이름: [______________]                │
│  부서: [______________] (선택)          │
│  경력: [▼ 선택하세요  ] (선택)          │
│                                        │
│  📋 40문항 | ⏱ 약 15분 소요            │
│                                        │
│         [검사 시작하기]                 │
└────────────────────────────────────────┘
```

**Phase 2 - Questions (QuestionCard + AnswerSelector)**
```
┌────────────────────────────────────────┐
│  ████████░░░░░░░░░░░  12/40            │
│                                        │
│  Q12. 새로운 프로그래밍 언어를 배울 때   │
│       가장 먼저 하는 것은?              │
│                                        │
│  ○ 매우 그렇지 않다  (1)               │
│  ○ 그렇지 않다      (2)               │
│  ● 보통이다          (3)               │
│  ○ 그렇다           (4)               │
│  ○ 매우 그렇다      (5)               │
│                                        │
│  [◀ 이전]              [다음 ▶]        │
└────────────────────────────────────────┘
```

### 7.3 ResultPage (`/result/[id]`)

```
┌────────────────────────────────────────┐
│  📊 검사 결과                           │
├────────────────────────────────────────┤
│                                        │
│  홍길동님의 개발자 적성검사 결과         │
│                                        │
│  ┌──────────────────────────────┐     │
│  │  종합 점수: 78 / 100         │     │
│  │  유형: 🖥️ 백엔드형           │     │
│  └──────────────────────────────┘     │
│                                        │
│  ┌──────────────────────────────┐     │
│  │      [레이더 차트]            │     │
│  │   논리적사고 ████████ 87%     │     │
│  │   문제해결  ██████░░ 75%     │     │
│  │   학습능력  ███████░ 82%     │     │
│  │   협업소통  █████░░░ 65%     │     │
│  │   코딩성향  ██████░░ 72%     │     │
│  │   스트레스  ████░░░░ 58%     │     │
│  └──────────────────────────────┘     │
│                                        │
│  📝 상세 분석                          │
│  ─────────────────────────────        │
│  [논리적 사고] 87% - 강점              │
│  구조적 분석 능력이 뛰어나며...         │
│                                        │
│  [스트레스 관리] 58% - 개선 필요        │
│  업무 압박 상황에서...                  │
│                                        │
│  [결과 저장] [인쇄하기]                │
└────────────────────────────────────────┘
```

### 7.4 AdminPage (`/admin`)

```
┌────────────────────────────────────────┐
│  📋 검사 결과 관리                      │
├────────────────────────────────────────┤
│  필터: [전체 ▼] 검사유형                │
│                                        │
│  # │ 이름    │ 유형   │ 점수 │ 결과    │ 일시        │
│  ──┼─────────┼────────┼──────┼────────┼────────────│
│  1 │ 홍길동  │ 개발자 │ 78   │ 백엔드 │ 2026-02-23 │
│  2 │ 김영희  │ 임직원 │ 85   │ 리더형 │ 2026-02-23 │
│  3 │ 이철수  │ 개발자 │ 92   │ 풀스택 │ 2026-02-22 │
│                                        │
│  [◀ 이전] 1 / 3 [다음 ▶]              │
└────────────────────────────────────────┘
```

## 8. State Management

클라이언트 상태는 React `useState`로 관리 (별도 상태 라이브러리 불필요).

### TestPage State
```typescript
// 검사 진행 상태
const [phase, setPhase] = useState<'intro' | 'testing' | 'submitting'>('intro');
const [userInfo, setUserInfo] = useState<UserInfo>({ name: '' });
const [currentIndex, setCurrentIndex] = useState(0);
const [answers, setAnswers] = useState<Map<number, number>>(new Map());
```

### ResultPage State
```typescript
// 결과 조회
const [result, setResult] = useState<TestResult | null>(null);
const [loading, setLoading] = useState(true);
```

## 9. Implementation Order

```
Phase 1: 기반 구조
  1. types/index.ts - 타입 정의
  2. lib/constants.ts - 상수 정의
  3. data/developer-questions.ts - 개발자 문항 데이터
  4. data/employee-questions.ts - 임직원 문항 데이터
  5. lib/scoring.ts - 점수 계산 로직

Phase 2: 데이터베이스
  6. lib/db.ts - SQLite 초기화
  7. app/api/test/submit/route.ts - 결과 제출 API
  8. app/api/test/result/[id]/route.ts - 결과 조회 API
  9. app/api/test/results/route.ts - 목록 조회 API

Phase 3: UI 컴포넌트
  10. components/common/Header.tsx
  11. components/common/Footer.tsx
  12. components/test/TestIntro.tsx
  13. components/test/QuestionCard.tsx
  14. components/test/AnswerSelector.tsx
  15. components/test/ProgressBar.tsx

Phase 4: 페이지 조립
  16. app/page.tsx - 홈 페이지 (리디자인)
  17. app/test/[type]/page.tsx - 검사 진행
  18. app/layout.tsx - 레이아웃 업데이트

Phase 5: 결과 & 차트
  19. components/result/ScoreSummary.tsx
  20. components/result/RadarChart.tsx
  21. components/result/CategoryDetail.tsx
  22. components/result/ResultActions.tsx
  23. app/result/[id]/page.tsx - 결과 페이지

Phase 6: 관리 & 마무리
  24. app/admin/page.tsx - 관리 페이지
  25. 반응형 디자인 점검
```

## 10. Dependencies to Install

```bash
npm install better-sqlite3 recharts uuid
npm install -D @types/better-sqlite3 @types/uuid
```

---

> Next Phase: `/pdca do aptitude-test`
