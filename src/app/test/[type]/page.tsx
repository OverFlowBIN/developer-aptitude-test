'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { TestType, UserInfo, Question, TimingData } from '@/types';
import { developerQuestions } from '@/data/developer-questions';
import { employeeQuestions } from '@/data/employee-questions';
import TestIntro from '@/components/test/TestIntro';
import QuestionCard from '@/components/test/QuestionCard';
import ProgressBar from '@/components/test/ProgressBar';

export default function TestPage() {
  const router = useRouter();
  const params = useParams();
  const testType = params.type as TestType;

  const [phase, setPhase] = useState<'intro' | 'testing' | 'submitting'>('intro');
  const [userInfo, setUserInfo] = useState<UserInfo>({ name: '' });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Map<number, 1 | 2 | 3 | 4 | 5>>(new Map());

  // Timing tracking
  const testStartTime = useRef<string>('');
  const questionStartTime = useRef<number>(0);
  const timings = useRef<Map<number, number>>(new Map());

  const questions: Question[] = useMemo(() => {
    if (testType === 'developer') return developerQuestions;
    if (testType === 'employee') return employeeQuestions;
    return [];
  }, [testType]);

  // Reset question start time when navigating
  useEffect(() => {
    if (phase === 'testing') {
      questionStartTime.current = Date.now();
    }
  }, [currentIndex, phase]);

  const isValidType = testType === 'developer' || testType === 'employee';

  if (!isValidType) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">잘못된 검사 유형</h2>
        <p className="text-gray-500">유효하지 않은 검사 유형입니다.</p>
      </div>
    );
  }

  const handleStart = (info: UserInfo) => {
    setUserInfo(info);
    setPhase('testing');
    testStartTime.current = new Date().toISOString();
    questionStartTime.current = Date.now();
  };

  const handleAnswer = (score: 1 | 2 | 3 | 4 | 5) => {
    const now = Date.now();
    const duration = now - questionStartTime.current;
    timings.current.set(questions[currentIndex].id, duration);

    const newAnswers = new Map(answers);
    newAnswers.set(questions[currentIndex].id, score);
    setAnswers(newAnswers);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const handleNext = async () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // 마지막 문항 - 제출
      setPhase('submitting');
      try {
        const answerArray = Array.from(answers.entries()).map(([questionId, score]) => ({
          questionId,
          score,
        }));

        const completedAt = new Date().toISOString();
        const questionTimings = Array.from(timings.current.entries()).map(([questionId, durationMs]) => ({
          questionId,
          durationMs,
        }));
        const totalDurationMs = questionTimings.reduce((sum, t) => sum + t.durationMs, 0);

        const timingData: TimingData = {
          questionTimings,
          totalDurationMs,
          startedAt: testStartTime.current,
          completedAt,
        };

        const res = await fetch('/api/test/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            testType,
            userInfo,
            answers: answerArray,
            timingData,
          }),
        });

        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || '제출에 실패했습니다.');
        }

        const data = await res.json();
        router.push(`/result/${data.id}`);
      } catch (error) {
        alert(error instanceof Error ? error.message : '오류가 발생했습니다.');
        setPhase('testing');
      }
    }
  };

  const answeredCount = answers.size;

  if (phase === 'intro') {
    return (
      <div className="px-4 py-16">
        <TestIntro testType={testType} onStart={handleStart} />
      </div>
    );
  }

  if (phase === 'submitting') {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="animate-pulse">
          <div className="text-4xl mb-4">...</div>
          <h2 className="text-xl font-semibold text-gray-700">결과를 분석하고 있습니다</h2>
          <p className="text-gray-500 mt-2">잠시만 기다려주세요</p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const currentScore = answers.get(currentQuestion.id) ?? null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <ProgressBar current={answeredCount} total={questions.length} />
      <QuestionCard
        question={currentQuestion}
        questionNumber={currentIndex + 1}
        totalQuestions={questions.length}
        selectedScore={currentScore}
        onAnswer={handleAnswer}
        onPrev={handlePrev}
        onNext={handleNext}
        isFirst={currentIndex === 0}
        isLast={currentIndex === questions.length - 1}
      />
    </div>
  );
}
