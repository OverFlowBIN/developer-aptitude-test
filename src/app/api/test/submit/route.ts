import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { getDb } from '@/lib/db';
import { calculateCategoryScores, classifyDeveloperType, classifyEmployeeType, calculateTotalScore } from '@/lib/scoring';
import { developerQuestions } from '@/data/developer-questions';
import { employeeQuestions } from '@/data/employee-questions';
import { Answer, TestType, UserInfo, TimingData } from '@/types';
import { calculateOverallConsistency } from '@/lib/validation';

interface SubmitBody {
  testType: TestType;
  userInfo: UserInfo;
  answers: Answer[];
  timingData?: TimingData;
}

export async function POST(request: NextRequest) {
  try {
    const body: SubmitBody = await request.json();
    const { testType, userInfo, answers, timingData } = body;

    if (!testType || !userInfo?.name || !answers?.length) {
      return NextResponse.json({ error: '필수 입력값이 누락되었습니다.' }, { status: 400 });
    }

    if (testType !== 'developer' && testType !== 'employee') {
      return NextResponse.json({ error: '유효하지 않은 검사 유형입니다.' }, { status: 400 });
    }

    const questions = testType === 'developer' ? developerQuestions : employeeQuestions;
    const expectedCount = questions.length;

    if (answers.length !== expectedCount) {
      return NextResponse.json(
        { error: `${expectedCount}개의 응답이 필요합니다. (${answers.length}개 제출됨)` },
        { status: 400 }
      );
    }

    for (const ans of answers) {
      if (ans.score < 1 || ans.score > 5) {
        return NextResponse.json({ error: '점수는 1~5 사이여야 합니다.' }, { status: 400 });
      }
    }

    const categoryScores = calculateCategoryScores(questions, answers, testType);
    const totalScore = calculateTotalScore(categoryScores);

    const classification = testType === 'developer'
      ? classifyDeveloperType(categoryScores)
      : classifyEmployeeType(categoryScores);

    const consistencyResult = calculateOverallConsistency(questions, answers, testType, timingData);

    const db = getDb();

    // Check for existing record with same name + test_type
    const existing = db.prepare(
      'SELECT id FROM test_results WHERE user_name = ? AND test_type = ?'
    ).get(userInfo.name, testType) as { id: string } | undefined;

    let id: string;
    let isUpdate = false;

    if (existing) {
      // UPDATE existing record
      id = existing.id;
      isUpdate = true;
      db.prepare(`
        UPDATE test_results
        SET department = ?, experience = ?, answers = ?, category_scores = ?, total_score = ?,
            result_type = ?, result_label = ?, result_description = ?,
            consistency_score = ?, consistency_data = ?, timing_data = ?,
            created_at = datetime('now')
        WHERE id = ?
      `).run(
        userInfo.department || null,
        userInfo.experience || null,
        JSON.stringify(answers),
        JSON.stringify(categoryScores),
        totalScore,
        classification.type,
        classification.label,
        classification.description,
        consistencyResult.overallScore,
        JSON.stringify(consistencyResult),
        timingData ? JSON.stringify(timingData) : null,
        id
      );
    } else {
      // INSERT new record
      id = uuidv4();
      db.prepare(`
        INSERT INTO test_results (id, test_type, user_name, department, experience, answers, category_scores, total_score, result_type, result_label, result_description, consistency_score, consistency_data, timing_data)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id,
        testType,
        userInfo.name,
        userInfo.department || null,
        userInfo.experience || null,
        JSON.stringify(answers),
        JSON.stringify(categoryScores),
        totalScore,
        classification.type,
        classification.label,
        classification.description,
        consistencyResult.overallScore,
        JSON.stringify(consistencyResult),
        timingData ? JSON.stringify(timingData) : null
      );
    }

    return NextResponse.json({ id, resultType: classification.type, totalScore, consistencyScore: consistencyResult.overallScore, isUpdate }, { status: isUpdate ? 200 : 201 });
  } catch (error) {
    console.error('Submit error:', error);
    return NextResponse.json({ error: '서버 오류가 발생했습니다.' }, { status: 500 });
  }
}
