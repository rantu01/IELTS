import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-light/50 via-white to-white" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text leading-tight tracking-tight">
              Practice IELTS Like the Real Exam
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-text-secondary leading-relaxed max-w-2xl">
              Take full-length IELTS mock tests with real exam simulation. Get instant scores, detailed feedback, and track your progress.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                href="/tests"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-medium rounded-xl hover:bg-primary-dark transition-all active:scale-[0.98]"
              >
                Start Free Test
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/tests"
                className="inline-flex items-center justify-center px-6 py-3 border border-border text-text font-medium rounded-xl hover:bg-surface transition-all active:scale-[0.98]"
              >
                Browse Tests
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-text">Everything You Need to Ace IELTS</h2>
          <p className="mt-3 text-text-secondary">Comprehensive test platform designed for real exam simulation.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Real Exam Simulation',
              description: 'Timed tests with the exact format, structure, and question types as the real IELTS exam.',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
            },
            {
              title: 'Instant Scoring',
              description: 'Get your scores immediately after submission with detailed breakdown by section and question type.',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              ),
            },
            {
              title: 'Detailed Analytics',
              description: 'Understand your strengths and weaknesses with comprehensive performance analysis and progress tracking.',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                </svg>
              ),
            },
            {
              title: 'Answer Review',
              description: 'Review every question with correct answers and detailed explanations to learn from your mistakes.',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              ),
            },
            {
              title: 'All Test Modules',
              description: 'Practice Listening, Reading, and Writing tests with authentic content and realistic difficulty levels.',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              ),
            },
            {
              title: 'Progress Tracking',
              description: 'Monitor your improvement over time with detailed stats, history of attempts, and performance trends.',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              ),
            },
          ].map((feature, i) => (
            <div key={i} className="bg-white rounded-xl border border-border p-6 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center text-primary mb-4">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-text mb-2">{feature.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-text">Mock Test Categories</h2>
            <p className="mt-3 text-text-secondary">Choose from our comprehensive test library.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { title: 'Listening', description: '4 sections, 40 questions, 40 minutes', icon: '🎧', count: '3 Tests' },
              { title: 'Reading', description: '3 passages, 40 questions, 60 minutes', icon: '📖', count: '3 Tests' },
              { title: 'Writing', description: '2 tasks, 60 minutes', icon: '✍️', count: '3 Tests' },
            ].map((cat, i) => (
              <Link key={i} href={`/tests`} className="bg-white rounded-xl border border-border p-6 hover:shadow-md transition-shadow group">
                <span className="text-3xl mb-4 block">{cat.icon}</span>
                <h3 className="font-semibold text-text text-lg mb-1 group-hover:text-primary transition-colors">{cat.title}</h3>
                <p className="text-sm text-text-secondary mb-3">{cat.description}</p>
                <span className="text-xs font-medium text-primary bg-primary-light px-2.5 py-1 rounded-full">{cat.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-text">Why Choose Our Platform?</h2>
            <div className="mt-8 space-y-5">
              {[
                { title: 'Authentic Experience', desc: 'Tests designed to mirror the real IELTS exam format, timing, and difficulty.' },
                { title: 'Instant Feedback', desc: 'Know your score immediately with detailed section-wise analysis and answer explanations.' },
                { title: 'Track Progress', desc: 'Monitor your improvement with comprehensive history and performance analytics.' },
                { title: 'Free Access', desc: 'All mock tests are completely free. No subscription required.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary-light flex items-center justify-center mt-0.5 shrink-0">
                    <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-text">{item.title}</h3>
                    <p className="text-sm text-text-secondary">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface rounded-xl border border-border p-8 text-center">
            <div className="grid grid-cols-3 gap-6 mb-8">
              {[
                { number: '9+', label: 'Mock Tests' },
                { number: '360+', label: 'Questions' },
                { number: '100%', label: 'Free' },
              ].map((stat, i) => (
                <div key={i}>
                  <p className="text-2xl sm:text-3xl font-bold text-primary">{stat.number}</p>
                  <p className="text-xs text-text-secondary mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
            <Link
              href="/tests"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-medium rounded-xl hover:bg-primary-dark transition-all active:scale-[0.98] w-full"
            >
              Start Your First Test
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
