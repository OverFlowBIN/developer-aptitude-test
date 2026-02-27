# Plan: Developer & Employee Aptitude Test

> Feature: aptitude-test
> Created: 2026-02-23
> Level: Starter (with SQLite API Routes)

---

## 1. Overview

개발자 및 임직원을 대상으로 한 적성검사 프로그램. 사용자가 40~60개의 문항에 응답하면 종합적인 결과(점수, 유형 분류, 레이더 차트, 상세 리포트)를 제공한다.

## 2. Target Users

| 사용자 유형 | 설명 |
|-------------|------|
| 현직 개발자 | 본인의 개발 성향/역량 분석 |
| 임직원 전체 | 직무 적성 및 강점 파악 |

## 3. Core Features

### 3.1 적성검사 모드

| 모드 | 문항 수 | 대상 | 측정 영역 |
|------|---------|------|-----------|
| 개발자 적성검사 | 40문항 | 개발자 / 개발자 지망생 | 논리적 사고, 문제해결, 협업, 학습능력, 코딩 성향 등 |
| 임직원 적성검사 | 50문항 | 전체 임직원 | 리더십, 커뮤니케이션, 분석력, 창의성, 실행력 등 |

### 3.2 검사 영역 (개발자)

| 영역 | 설명 | 문항 수 |
|------|------|---------|
| 논리적 사고 | 문제를 구조화하고 분석하는 능력 | 8 |
| 문제 해결 | 복잡한 문제를 풀어내는 접근법 | 8 |
| 학습 능력 | 새로운 기술을 습득하는 역량 | 6 |
| 협업/소통 | 팀워크와 커뮤니케이션 능력 | 6 |
| 코딩 성향 | 프론트엔드/백엔드/풀스택/DevOps 적합도 | 6 |
| 스트레스 관리 | 압박 상황에서의 대처 능력 | 6 |

### 3.3 검사 영역 (임직원)

| 영역 | 설명 | 문항 수 |
|------|------|---------|
| 리더십 | 팀을 이끌고 동기부여하는 능력 | 10 |
| 커뮤니케이션 | 효과적인 의사소통 역량 | 10 |
| 분석력 | 데이터/상황을 분석하는 능력 | 8 |
| 창의성 | 새로운 아이디어를 제시하는 능력 | 8 |
| 실행력 | 계획을 실제로 수행하는 능력 | 8 |
| 적응력 | 변화에 유연하게 대응하는 능력 | 6 |

### 3.4 결과 제공

| 항목 | 설명 |
|------|------|
| 종합 점수 | 100점 만점 환산 점수 |
| 유형 분류 | 개발자: 프론트엔드형/백엔드형/풀스택형/DevOps형/PM형 |
|            | 임직원: 리더형/분석형/크리에이터형/실행형/소통형 |
| 레이더 차트 | 각 영역별 점수를 시각적 차트로 표현 |
| 상세 리포트 | 각 영역별 강점/약점 분석 및 개선 제안 |

## 4. User Flow

```
[시작 화면]
    ↓
[검사 유형 선택] → 개발자 적성검사 / 임직원 적성검사
    ↓
[사용자 정보 입력] → 이름, 부서(선택), 경력(선택)
    ↓
[검사 진행] → 문항별 5점 리커트 척도 응답
    ↓  (진행률 표시 바)
[결과 화면] → 종합 점수 + 유형 + 레이더 차트 + 상세 분석
    ↓
[결과 저장/공유] → SQLite 저장 + PDF 내보내기(선택)
```

## 5. Pages (Routes)

| Route | 페이지 | 설명 |
|-------|--------|------|
| `/` | 홈 | 서비스 소개 + 검사 시작 버튼 |
| `/test/developer` | 개발자 검사 | 개발자 적성검사 진행 |
| `/test/employee` | 임직원 검사 | 임직원 적성검사 진행 |
| `/result/[id]` | 결과 페이지 | 종합 결과 + 차트 + 상세 분석 |
| `/admin` | 관리 페이지 | 검사 결과 목록 조회 (간단) |

## 6. Tech Stack

| 기술 | 용도 |
|------|------|
| Next.js 14 (App Router) | 프레임워크 |
| TypeScript | 타입 안전성 |
| Tailwind CSS | 스타일링 |
| better-sqlite3 | 데이터 저장 |
| Chart.js / Recharts | 레이더 차트 |
| Next.js API Routes | SQLite 연동 API |

## 7. Data Model (Conceptual)

### TestResult
```
- id: string (UUID)
- testType: 'developer' | 'employee'
- userName: string
- department: string (optional)
- experience: string (optional)
- scores: JSON (영역별 점수)
- totalScore: number
- resultType: string (유형 분류)
- createdAt: datetime
```

### Question (Static JSON)
```
- id: number
- testType: 'developer' | 'employee'
- category: string (영역)
- text: string (질문 내용)
- options: array (5점 리커트 척도)
- weight: number (가중치)
```

## 8. Non-Functional Requirements

| 항목 | 요구사항 |
|------|----------|
| 응답 시간 | 각 문항 전환 < 200ms |
| 모바일 대응 | 반응형 디자인 (모바일 우선) |
| 접근성 | 키보드 네비게이션 지원 |
| 데이터 보안 | 개인정보 최소 수집, SQLite 파일 보호 |
| 브라우저 지원 | Chrome, Safari, Edge, Firefox 최신 버전 |

## 9. Milestones

| 단계 | 내용 | 우선순위 |
|------|------|----------|
| M1 | 프로젝트 구조 + 홈 페이지 | P0 |
| M2 | 검사 문항 데이터 + 검사 진행 UI | P0 |
| M3 | 결과 계산 로직 + 결과 화면 | P0 |
| M4 | SQLite 연동 + API Routes | P0 |
| M5 | 레이더 차트 + 상세 리포트 | P1 |
| M6 | 관리 페이지 (결과 목록) | P1 |
| M7 | 반응형 디자인 + 접근성 | P1 |
| M8 | PDF 내보내기 (선택) | P2 |

## 10. Risks & Mitigations

| 리스크 | 대응 방안 |
|--------|-----------|
| 문항 품질 | 검증된 적성검사 이론 참고 (MBTI, DISC 등) |
| SQLite 동시 접근 | WAL 모드 활용, 단일 서버 환경 전제 |
| 차트 렌더링 성능 | 경량 차트 라이브러리 선택 (Recharts) |
| 문항 수 과다 | 영역별 핵심 문항 선별, 진행률 표시 |

---

> Next Phase: `/pdca design aptitude-test`
