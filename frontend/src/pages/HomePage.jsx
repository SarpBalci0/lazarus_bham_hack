import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const CODE_SYMBOLS = [
  '{', '}', '</>', '()', '=>', '[]', 'if', 'for', '{ }', '===',
  'def', '++', 'int', 'let', 'fn', 'var', 'null', 'true', '!=',
  'else', 'void', 'new', 'this', 'try', 'catch', 'class', 'return',
  '&&', '||', '::', '->', '#', 'async', 'await', 'import', 'const',
];

function FloatingParticles() {
  const particles = useMemo(() => {
    const items = [];
    const count = 36;
    for (let i = 0; i < count; i++) {
      const side = i < count / 2 ? (2 + (i * 3.7) % 16) : (82 + (i * 2.9) % 17);
      items.push({
        id: i,
        symbol: CODE_SYMBOLS[i % CODE_SYMBOLS.length],
        left: `${side}%`,
        top: `${5 + (i * 2.8) % 90}%`,
        duration: 12 + (i * 2.3) % 20,
        delay: -(i * 1.4),
        size: 14 + (i % 6) * 4,
        opacity: 0.12 + (i % 5) * 0.04,
      });
    }
    return items;
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute text-purple-400 font-mono select-none"
          style={{
            left: p.left,
            top: p.top,
            fontSize: `${p.size}px`,
            opacity: p.opacity,
            animation: `floatParticle ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        >
          {p.symbol}
        </span>
      ))}
    </div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setIsLoggedIn(false);
      return;
    }
    api.get('/auth/me')
      .then(() => setIsLoggedIn(true))
      .catch(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('user_id');
        localStorage.removeItem('plan_id');
        localStorage.removeItem('plan_language');
        setIsLoggedIn(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* ── Navbar ── */}
      <nav className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => navigate('/')} className="text-xl font-bold tracking-tight hover:opacity-80 transition-opacity">
            <span className="text-white">re</span>
            <span className="text-purple-400">code</span>
          </button>

          {/* Nav links */}
          <div className="hidden sm:flex items-center gap-8 text-sm text-gray-300">
            {isLoggedIn && (
              <>
                <button
                  onClick={() => navigate('/calendar')}
                  className="hover:text-white transition-colors"
                >
                  Calendar
                </button>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="hover:text-white transition-colors"
                >
                  Progress Board
                </button>
              </>
            )}
          </div>

          {/* Sign In / Sign Out */}
          {isLoggedIn ? (
            <button
              onClick={() => {
                localStorage.removeItem('token');
                localStorage.removeItem('user_id');
                localStorage.removeItem('plan_id');
                localStorage.removeItem('plan_language');
                window.location.href = '/';
              }}
              className="border border-white/20 hover:border-white/40 text-white text-sm font-medium px-5 py-2 rounded-full transition-colors"
            >
              Sign Out
            </button>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium px-5 py-2 rounded-full transition-colors"
            >
              Sign In
            </button>
          )}
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 pb-24 relative">
        <FloatingParticles />

        {/* Badge */}
        <div className="mb-10 flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 relative z-10 animate-fade-up">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-sm text-gray-300">Revive your code. Master new skills.</span>
        </div>

        {/* Headline */}
        <h1 className="max-w-4xl text-5xl sm:text-7xl font-bold leading-[1.1] tracking-tight mb-8 relative z-10 animate-fade-up-delay-1">
          The ultimate{' '}
          <span className="italic font-light text-purple-300">resurrection</span>{' '}
          for your dead code.
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl text-lg sm:text-xl text-gray-400 leading-relaxed mb-12 relative z-10 animate-fade-up-delay-2">
          Say goodbye to abandoned projects and hello to personalized,
          AI-powered coding challenges that bring your skills back to life.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 relative z-10 animate-fade-up-delay-3">
          <button
            onClick={() => navigate(isLoggedIn ? '/chat' : '/login')}
            className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-8 py-3.5 rounded-full text-base transition-colors shadow-lg shadow-purple-600/25"
          >
            Start Your Challenge
          </button>
          <button
            onClick={() => {
              const el = document.getElementById('features');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-3.5 rounded-full text-base transition-colors"
          >
            See How It Works
          </button>
        </div>
      </main>

      {/* ── Gradient divider ── */}
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/20 to-black" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-purple-600/10 blur-[100px]" />
      </div>

      {/* ── Features Section ── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
            How <span className="text-purple-400">recode</span> Works
          </h2>
          <p className="text-gray-400 text-center max-w-xl mx-auto mb-16">
            Three simple steps to transform your coding journey with AI-powered mentorship.
          </p>

          <div className="grid sm:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 hover:border-purple-500/40 transition-colors">
              <div className="w-12 h-12 bg-purple-600/20 rounded-xl flex items-center justify-center text-purple-400 text-xl font-bold mb-5">
                1
              </div>
              <h3 className="text-lg font-semibold mb-3">Tell Your Goal</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Chat with our AI coach. Tell it what you want to learn, how many days you have, and your daily hours.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 hover:border-purple-500/40 transition-colors">
              <div className="w-12 h-12 bg-purple-600/20 rounded-xl flex items-center justify-center text-purple-400 text-xl font-bold mb-5">
                2
              </div>
              <h3 className="text-lg font-semibold mb-3">Get Your Plan</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Receive a personalized day-by-day challenge plan tailored to your skill level and goals.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 hover:border-purple-500/40 transition-colors">
              <div className="w-12 h-12 bg-purple-600/20 rounded-xl flex items-center justify-center text-purple-400 text-xl font-bold mb-5">
                3
              </div>
              <h3 className="text-lg font-semibold mb-3">Code & Improve</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Solve challenges, get instant AI feedback with reference solutions, and track your progress.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/10 py-8 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-sm text-gray-500">
          <span>
            <span className="text-white font-semibold">re</span>
            <span className="text-purple-400 font-semibold">code</span>
            {' '}— Revive Your Code
          </span>
          <span>Built for Birmingham Hackathon 2025</span>
        </div>
      </footer>
    </div>
  );
}
