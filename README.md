# 개발자 & 임직원 적성검사

개발자와 임직원을 위한 웹 기반 적성검사 프로그램입니다. 각 개인의 강점과 적합한 역할을 분석하여 제공합니다.

## 주요 기능

### 검사 유형
- **개발자 적성검사** (40문항, 약 15분) - 논리적 사고, 문제 해결, 코딩 성향 등을 분석하여 적합한 개발 분야 추천
- **임직원 적성검사** (50문항, 약 20분) - 리더십, 커뮤니케이션, 창의성 등을 분석하여 직무 적성 파악

### 분석 카테고리

| 개발자 검사 | 임직원 검사 |
|------------|-----------|
| 논리적 사고 | 리더십 |
| 문제 해결 | 커뮤니케이션 |
| 학습 능력 | 분석력 |
| 협업 능력 | 창의성 |
| 코딩 성향 | 실행력 |
| 스트레스 관리 | 적응력 |

### 결과 유형

- **개발자**: Frontend / Backend / Fullstack / DevOps / PM
- **임직원**: Leader / Analyst / Creator / Executor / Communicator

### 응답 일관성 검증
- 동일 응답 패턴 감지
- 역채점 문항 일관성 분석
- 응답 시간 기반 신뢰도 측정

### 기타
- 레이더 차트 기반 결과 시각화
- 관리자 대시보드 (`/admin`)
- 동일 이름 재검사 시 기존 결과 업데이트 (UPSERT)

## 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite (better-sqlite3)
- **Chart**: Recharts

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버

```bash
npm run dev
```

http://localhost:3000 에서 접속

### 프로덕션 빌드

```bash
npm run build
npm start
```

## 프로젝트 구조

```
src/
├── app/                    # App Router 페이지
│   ├── page.tsx            # 메인 페이지
│   ├── test/[type]/        # 검사 진행 페이지
│   ├── result/[id]/        # 결과 상세 페이지
│   ├── admin/              # 관리자 대시보드
│   ├── validation-info/    # 검사 검증 정보
│   └── api/test/           # API 라우트
│       ├── submit/         # 검사 제출
│       ├── results/        # 결과 목록
│       ├── result/[id]/    # 결과 상세
│       └── statistics/     # 통계
├── components/
│   ├── common/             # Header, Footer
│   ├── test/               # 검사 관련 컴포넌트
│   └── result/             # 결과 관련 컴포넌트
├── data/                   # 문항 데이터
├── lib/                    # DB, 채점, 검증 로직
└── types/                  # TypeScript 타입 정의
```
