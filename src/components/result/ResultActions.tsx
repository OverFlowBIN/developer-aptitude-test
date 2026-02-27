'use client';

import Link from 'next/link';

export default function ResultActions() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      <button
        onClick={handlePrint}
        className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
      >
        인쇄하기
      </button>
      <Link
        href="/"
        className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
      >
        다른 검사하기
      </Link>
    </div>
  );
}
