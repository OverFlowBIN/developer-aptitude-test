'use client';

import { TestType, ResultTypeInfo } from '@/types';
import { DEVELOPER_RESULT_TYPES, EMPLOYEE_RESULT_TYPES } from '@/lib/constants';

interface ResultDetailProps {
  resultType: string;
  testType: TestType;
}

export default function ResultDetail({ resultType, testType }: ResultDetailProps) {
  const typeMap = testType === 'developer' ? DEVELOPER_RESULT_TYPES : EMPLOYEE_RESULT_TYPES;
  const info = (typeMap as Record<string, ResultTypeInfo>)[resultType];

  if (!info) return null;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-5">유형 상세 분석</h3>

      <div className="space-y-5">
        {/* 핵심 강점 */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
            <span>💪</span> 핵심 강점
          </h4>
          <ul className="space-y-1.5 ml-1">
            {info.strengths.map((s) => (
              <li key={s} className="text-sm text-gray-600 flex items-start gap-2">
                <span className="text-blue-400 mt-1.5 shrink-0 w-1 h-1 rounded-full bg-blue-400" />
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* 추천 역할 */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
            <span>🎯</span> 추천 역할
          </h4>
          <div className="flex flex-wrap gap-2">
            {info.roles.map((r) => (
              <span
                key={r}
                className="inline-block px-3 py-1 text-sm font-medium text-blue-700 bg-blue-50 rounded-full"
              >
                {r}
              </span>
            ))}
          </div>
        </div>

        {/* 성장 포인트 */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
            <span>📈</span> 성장 포인트
          </h4>
          <p className="text-sm text-gray-600 leading-relaxed">{info.growth}</p>
        </div>

        {/* 추천 기술 스택 (개발자만) */}
        {info.techStack && info.techStack.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
              <span>🛠️</span> 추천 기술 스택
            </h4>
            <div className="flex flex-wrap gap-2">
              {info.techStack.map((t) => (
                <span
                  key={t}
                  className="inline-block px-3 py-1 text-sm font-medium text-gray-600 bg-gray-100 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
