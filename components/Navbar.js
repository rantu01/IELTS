'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname.startsWith('/exam')) return null;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">I</span>
            </div>
            <span className="font-semibold text-text text-lg">IELTS Mock</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/tests" className={`text-sm font-medium transition-colors ${pathname === '/tests' ? 'text-primary' : 'text-text-secondary hover:text-text'}`}>
              Mock Tests
            </Link>
            <Link href="/dashboard" className={`text-sm font-medium transition-colors ${pathname === '/dashboard' ? 'text-primary' : 'text-text-secondary hover:text-text'}`}>
              Dashboard
            </Link>
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg hover:bg-surface transition-colors" aria-label="Toggle menu">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-2">
            <Link href="/tests" onClick={() => setMobileOpen(false)} className={`block px-3 py-2 rounded-lg text-sm font-medium ${pathname === '/tests' ? 'text-primary bg-primary-light' : 'text-text-secondary hover:text-text hover:bg-surface'}`}>
              Mock Tests
            </Link>
            <Link href="/dashboard" onClick={() => setMobileOpen(false)} className={`block px-3 py-2 rounded-lg text-sm font-medium ${pathname === '/dashboard' ? 'text-primary bg-primary-light' : 'text-text-secondary hover:text-text hover:bg-surface'}`}>
              Dashboard
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
