'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith('/exam')) return null;

  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">I</span>
              </div>
              <span className="font-semibold text-text">IELTS Mock</span>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Practice IELTS mock tests with real exam simulation. Improve your score with our comprehensive test platform.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-text mb-3 text-sm">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/tests" className="block text-sm text-text-secondary hover:text-primary transition-colors">Mock Tests</Link>
              <Link href="/dashboard" className="block text-sm text-text-secondary hover:text-primary transition-colors">Dashboard</Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-text mb-3 text-sm">Test Modules</h3>
            <div className="space-y-2">
              <span className="block text-sm text-text-secondary">Listening Practice</span>
              <span className="block text-sm text-text-secondary">Reading Practice</span>
              <span className="block text-sm text-text-secondary">Writing Practice</span>
            </div>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-text-secondary">&copy; {new Date().getFullYear()} IELTS Mock. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
