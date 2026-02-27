'use client';

import { useState } from 'react';
import { TestType, UserInfo } from '@/types';
import { EXPERIENCE_OPTIONS } from '@/lib/constants';

interface TestIntroProps {
  testType: TestType;
  onStart: (userInfo: UserInfo) => void;
}

export default function TestIntro({ testType, onStart }: TestIntroProps) {
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');
  const [experience, setExperience] = useState('');

  const isDevTest = testType === 'developer';
  const questionCount = isDevTest ? 40 : 50;
  const estimatedTime = isDevTest ? '약 15분' : '약 20분';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onStart({
      name: name.trim(),
      department: department.trim() || undefined,
      experience: experience || undefined,
    });
  };

  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {isDevTest ? '개발자 적성검사' : '임직원 적성검사'}
        </h2>
        <p className="text-gray-500 mb-6">
          아래 정보를 입력하고 검사를 시작하세요.
        </p>

        <div className="flex gap-4 mb-6 text-sm">
          <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
            {questionCount}문항
          </span>
          <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full">
            {estimatedTime}
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              이름 <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="이름을 입력하세요"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
              required
            />
          </div>

          <div>
            <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-1">
              부서 <span className="text-gray-400">(선택)</span>
            </label>
            <input
              id="department"
              type="text"
              value={department}
              onChange={e => setDepartment(e.target.value)}
              placeholder="소속 부서"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
            />
          </div>

          <div>
            <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">
              경력 <span className="text-gray-400">(선택)</span>
            </label>
            <select
              id="experience"
              value={experience}
              onChange={e => setExperience(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow bg-white"
            >
              <option value="">선택하세요</option>
              {EXPERIENCE_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors mt-4"
          >
            검사 시작하기
          </button>
        </form>
      </div>
    </div>
  );
}
