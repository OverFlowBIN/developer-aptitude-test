import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '20')));
    const testType = searchParams.get('testType');
    const offset = (page - 1) * limit;

    const db = getDb();

    let countSql = 'SELECT COUNT(*) as total FROM test_results';
    let querySql = 'SELECT id, user_name, test_type, total_score, result_label, created_at FROM test_results';
    const params: unknown[] = [];

    if (testType && (testType === 'developer' || testType === 'employee')) {
      countSql += ' WHERE test_type = ?';
      querySql += ' WHERE test_type = ?';
      params.push(testType);
    }

    querySql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';

    const countRow = db.prepare(countSql).get(...params) as { total: number };
    const total = countRow.total;

    const rows = db.prepare(querySql).all(...params, limit, offset) as Record<string, unknown>[];

    const results = rows.map(row => ({
      id: row.id,
      userName: row.user_name,
      testType: row.test_type,
      totalScore: row.total_score,
      resultLabel: row.result_label,
      createdAt: row.created_at,
    }));

    return NextResponse.json({
      results,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error('Results fetch error:', error);
    return NextResponse.json({ error: '서버 오류가 발생했습니다.' }, { status: 500 });
  }
}
