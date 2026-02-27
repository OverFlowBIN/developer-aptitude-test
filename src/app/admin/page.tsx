'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { TestResultListItem, TestType } from '@/types';

interface ResultsResponse {
  results: TestResultListItem[];
  total: number;
  page: number;
  totalPages: number;
}

export default function AdminPage() {
  const [data, setData] = useState<ResultsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<TestType | ''>('');

  useEffect(() => {
    async function fetchResults() {
      setLoading(true);
      try {
        const params = new URLSearchParams({ page: String(page), limit: '20' });
        if (filter) params.set('testType', filter);
        const res = await fetch(`/api/test/results?${params}`);
        const json = await res.json();
        setData(json);
      } catch {
        setData(null);
      } finally {
        setLoading(false);
      }
    }
    fetchResults();
  }, [page, filter]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">검사 결과 관리</h1>

      <div className="mb-4 flex items-center gap-3">
        <label className="text-sm text-gray-600">필터:</label>
        <select
          value={filter}
          onChange={e => { setFilter(e.target.value as TestType | ''); setPage(1); }}
          className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white"
        >
          <option value="">전체</option>
          <option value="developer">개발자</option>
          <option value="employee">임직원</option>
        </select>
        {data && (
          <span className="text-sm text-gray-500">총 {data.total}건</span>
        )}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-4 py-3 text-left font-medium text-gray-600">#</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">이름</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">유형</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">점수</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">결과</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">일시</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-gray-400">
                  불러오는 중...
                </td>
              </tr>
            ) : !data || data.results.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-gray-400">
                  검사 결과가 없습니다.
                </td>
              </tr>
            ) : (
              data.results.map((item, idx) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-500">
                    {(data.page - 1) * 20 + idx + 1}
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/result/${item.id}`} className="text-blue-600 hover:underline">
                      {item.userName}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      item.testType === 'developer'
                        ? 'bg-blue-50 text-blue-700'
                        : 'bg-purple-50 text-purple-700'
                    }`}>
                      {item.testType === 'developer' ? '개발자' : '임직원'}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium">{item.totalScore}</td>
                  <td className="px-4 py-3">{item.resultLabel}</td>
                  <td className="px-4 py-3 text-gray-500">
                    {new Date(item.createdAt).toLocaleDateString('ko-KR')}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {data && data.totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-6">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 text-sm bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            이전
          </button>
          <span className="text-sm text-gray-600">
            {data.page} / {data.totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(data.totalPages, p + 1))}
            disabled={page === data.totalPages}
            className="px-4 py-2 text-sm bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            다음
          </button>
        </div>
      )}
    </div>
  );
}
