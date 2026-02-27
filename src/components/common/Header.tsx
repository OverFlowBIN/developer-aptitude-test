'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
          Aptitude Test
        </Link>
        <nav className="flex gap-4 text-sm">
          <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
            홈
          </Link>
          <Link href="/admin" className="text-gray-600 hover:text-gray-900 transition-colors">
            관리
          </Link>
        </nav>
      </div>
    </header>
  );
}
