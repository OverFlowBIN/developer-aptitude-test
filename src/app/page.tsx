import Link from 'next/link';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          개발자 & 임직원 적성검사
        </h1>
        <p className="text-lg text-gray-600">
          나에게 맞는 역할과 강점을 찾아보세요
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* 개발자 적성검사 */}
        <Link
          href="/test/developer"
          className="group block bg-white rounded-2xl shadow-sm border border-gray-200 p-8 hover:shadow-md hover:border-blue-300 transition-all"
        >
          <div className="text-4xl mb-4">{"</>"}</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
            개발자 적성검사
          </h2>
          <p className="text-gray-500 mb-6">
            논리적 사고, 문제 해결, 코딩 성향 등을 분석하여 나에게 맞는 개발 분야를 찾아보세요.
          </p>
          <div className="flex gap-3 text-sm">
            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full">40문항</span>
            <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full">약 15분</span>
          </div>
          <div className="mt-6 text-blue-600 font-medium group-hover:translate-x-1 transition-transform">
            시작하기 →
          </div>
        </Link>

        {/* 임직원 적성검사 */}
        <Link
          href="/test/employee"
          className="group block bg-white rounded-2xl shadow-sm border border-gray-200 p-8 hover:shadow-md hover:border-purple-300 transition-all"
        >
          <div className="text-4xl mb-4">{"[:]"}</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
            임직원 적성검사
          </h2>
          <p className="text-gray-500 mb-6">
            리더십, 커뮤니케이션, 창의성 등을 분석하여 나의 직무 적성과 강점을 파악하세요.
          </p>
          <div className="flex gap-3 text-sm">
            <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full">50문항</span>
            <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full">약 20분</span>
          </div>
          <div className="mt-6 text-purple-600 font-medium group-hover:translate-x-1 transition-transform">
            시작하기 →
          </div>
        </Link>
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/validation-info"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm transition-colors"
        >
          <span>검사 검증 정보</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </div>
  );
}
