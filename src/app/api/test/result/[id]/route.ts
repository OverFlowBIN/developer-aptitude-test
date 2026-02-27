import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { TestResult } from '@/types';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const db = getDb();
    const row = db.prepare('SELECT * FROM test_results WHERE id = ?').get(id) as Record<string, unknown> | undefined;

    if (!row) {
      return NextResponse.json({ error: '결과를 찾을 수 없습니다.' }, { status: 404 });
    }

    const result: TestResult = {
      id: row.id as string,
      testType: row.test_type as TestResult['testType'],
      userName: row.user_name as string,
      department: row.department as string | null,
      experience: row.experience as string | null,
      categoryScores: JSON.parse(row.category_scores as string),
      totalScore: row.total_score as number,
      resultType: row.result_type as string,
      resultLabel: row.result_label as string,
      resultDescription: row.result_description as string,
      createdAt: row.created_at as string,
    };

    if (row.consistency_score != null) {
      result.consistencyScore = row.consistency_score as number;
    }
    if (row.consistency_data) {
      result.consistencyData = JSON.parse(row.consistency_data as string);
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('Result fetch error:', error);
    return NextResponse.json({ error: '서버 오류가 발생했습니다.' }, { status: 500 });
  }
}
