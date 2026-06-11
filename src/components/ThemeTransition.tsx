import { useEffect, useRef } from 'react';
import { useTheme } from '@/components/ThemeProvider';

export default function ThemeTransition() {
  const { isTransitioning, isDark, transitionOrigin, transitionTargetIsDark } = useTheme();
  const ringsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (ringsRef.current.length === 0 || !isTransitioning) return;
    ringsRef.current.forEach((el) => {
      if (!el) return;
      el.style.transition = 'none';
      el.style.transform = 'scale(0)';
      el.style.opacity = '1';
    });
    void ringsRef.current[0]?.offsetHeight;
    ringsRef.current.forEach((el, i) => {
      if (!el) return;
      el.style.transition = `transform 620ms cubic-bezier(0.22, 0.61, 0.36, 1) ${i * 50}ms, opacity 320ms ease-out ${380 + i * 40}ms`;
      el.style.transform = 'scale(1)';
      el.style.opacity = '0';
    });
  }, [isTransitioning]);

  if (!isTransitioning) return null;

  const targetIsDark = transitionTargetIsDark ?? isDark;
  const bg = targetIsDark ? '#0a0a0f' : '#faf8f5';
  const origin = transitionOrigin || { x: '50%', y: '50%' };

  return (
    <div
      className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden"
      style={{ animation: 'theme-transition-fade 820ms cubic-bezier(.4,0,.2,1) forwards' }}
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          ref={(el) => { ringsRef.current[i] = el; }}
          className="absolute rounded-full"
          style={{
            left: origin.x,
            top: origin.y,
            width: '220vmax',
            height: '220vmax',
            marginLeft: '-110vmax',
            marginTop: '-110vmax',
            backgroundColor: bg,
            opacity: 0.2 + i * 0.16,
            filter: `blur(${i * 4}px)`,
            transform: 'scale(0)',
            willChange: 'transform',
          }}
        />
      ))}
      <div
        className="absolute rounded-full"
        style={{
          left: origin.x,
          top: origin.y,
          width: '220vmax',
          height: '220vmax',
          marginLeft: '-110vmax',
          marginTop: '-110vmax',
          backgroundColor: bg,
          transform: 'scale(0)',
          opacity: 0.94,
          animation: 'ripple-expand 660ms cubic-bezier(0.22, 0.61, 0.36, 1) forwards',
        }}
      />
    </div>
  );
}
