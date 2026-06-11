import { useEffect, useState } from 'react';

const LOADING_TEXT = 'Abdullah Ishaq';

export default function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const t1 = setTimeout(() => setHidden(true), 800);
      const t2 = setTimeout(() => setVisible(false), 1400);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [progress]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#0a0a0f] transition-all duration-700 ease-in-out ${
        hidden ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
      }`}
    >
      {/* Glow background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-96 h-96 rounded-full bg-accent-orange/5 blur-[100px] animate-pulse-slow" />
      </div>

      {/* Animated letters */}
      <div className="relative mb-10">
        <div className="flex items-center justify-center gap-1">
          {LOADING_TEXT.split('').map((char, i) => (
            <span
              key={i}
              className="inline-block text-3xl md:text-4xl font-bold font-display gradient-text"
              style={{
                animation: `letter-pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.06}s forwards`,
                opacity: 0,
                transform: 'translateY(20px) scale(0.5)',
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </div>

        {/* Subtitle under name */}
        <div
          className="text-center mt-3 text-sm tracking-[0.3em] uppercase text-gray-500"
          style={{
            animation: 'fade-in-up 0.8s ease-out 1.2s forwards',
            opacity: 0,
          }}
        >
          Engineer & Scientist
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-56 md:w-72 h-1 rounded-full bg-gray-800/80 overflow-hidden relative">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent-orange to-accent-amber transition-all duration-300 ease-out"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>

      {/* Percentage */}
      <div
        className="mt-3 text-xs font-mono text-gray-500 tracking-wider"
        style={{
          animation: 'fade-in-up 0.5s ease-out 0.5s forwards',
          opacity: 0,
        }}
      >
        {Math.min(Math.round(progress), 100)}%
      </div>

      {/* Orbiting dots */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-72 h-72 md:w-96 md:h-96">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="absolute inset-0"
              style={{
                animation: `orbit-ring ${12 + i * 3}s linear infinite`,
                animationDelay: `${i * 0.5}s`,
              }}
            >
              <div
                className="absolute w-1.5 h-1.5 rounded-full bg-accent-orange/60"
                style={{
                  top: `${10 + i * 8}%`,
                  left: '50%',
                  transform: 'translateX(-50%)',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}