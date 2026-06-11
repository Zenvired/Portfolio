import { useEffect, useRef } from 'react';
import { useTheme } from '@/components/ThemeProvider';

interface Particle {
  x: number;
  y: number;
  angle: number;
  radius: number;
  speed: number;
  size: number;
  life: number;
  color: string;
}

export default function BlackHoleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const particles: Particle[] = [];
    const stars: Array<{ x: number; y: number; size: number; opacity: number; twinkleSpeed: number; phase: number }> = [];

    const W = () => window.innerWidth;
    const H = () => window.innerHeight;
    const CX = () => W() / 2;
    const CY = () => H() / 2;
    const BH_RADIUS = () => Math.min(W(), H()) * 0.32;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = W();
      const h = H();
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    };

    const initStars = () => {
      stars.length = 0;
      const count = Math.floor((W() * H()) / 1500);
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * W(),
          y: Math.random() * H(),
          size: Math.random() * 1.8 + 0.3,
          opacity: Math.random() * 0.6 + 0.4,
          twinkleSpeed: Math.random() * 0.03 + 0.01,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const spawnParticles = () => {
      const cx = CX();
      const cy = CY();
      const r = BH_RADIUS();
      const count = 4;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = r * 1.5 + Math.random() * r * 4;
        particles.push({
          x: cx + Math.cos(angle) * dist,
          y: cy + Math.sin(angle) * dist,
          angle,
          radius: dist,
          speed: 0.5 + Math.random() * 2,
          size: Math.random() * 2.5 + 0.8,
          life: 0,
          color: Math.random() > 0.6 ? '#e0602e' : Math.random() > 0.5 ? '#d4933f' : '#ff8844',
        });
      }
    };

    const draw = () => {
      const t = timeRef.current++;
      const w = W();
      const h = H();
      const cx = CX();
      const cy = CY();
      const r = BH_RADIUS();
      const pulse = Math.sin(t * 0.02) * 0.08 + 1;
      const rp = r * pulse;
      const isDarkMode = isDark;

      ctx.clearRect(0, 0, w, h);

      // === Deep space background ===
      if (isDarkMode) {
        const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h));
        bg.addColorStop(0, 'rgba(18, 12, 28, 0.5)');
        bg.addColorStop(0.3, 'rgba(10, 8, 16, 0.8)');
        bg.addColorStop(1, 'rgba(5, 4, 10, 1)');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
      } else {
        const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h));
        bg.addColorStop(0, 'rgba(25, 18, 35, 0.25)');
        bg.addColorStop(0.3, 'rgba(15, 12, 22, 0.5)');
        bg.addColorStop(1, 'rgba(8, 8, 14, 0.8)');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);
      }

      // === Outer ambient glow (massive) ===
      const glowAlpha = isDarkMode ? 0.2 : 0.12;
      const outerGlow = ctx.createRadialGradient(cx, cy, rp * 0.5, cx, cy, rp * 7);
      outerGlow.addColorStop(0, `rgba(224, 96, 46, ${glowAlpha})`);
      outerGlow.addColorStop(0.15, `rgba(212, 100, 40, ${glowAlpha * 0.5})`);
      outerGlow.addColorStop(0.3, `rgba(180, 80, 30, ${glowAlpha * 0.25})`);
      outerGlow.addColorStop(0.6, `rgba(140, 60, 20, ${glowAlpha * 0.12})`);
      outerGlow.addColorStop(1, 'rgba(10, 10, 15, 0)');
      ctx.fillStyle = outerGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, rp * 7, 0, Math.PI * 2);
      ctx.fill();

      // === Stars (with gravitational lensing) ===
      stars.forEach((star) => {
        const dx = star.x - cx;
        const dy = star.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const angle = Math.atan2(dy, dx);
        let sx = star.x;
        let sy = star.y;

        if (dist < rp * 6 && dist > rp * 0.5) {
          const lens = (1 - dist / (rp * 6)) * 0.5;
          const orbit = (1 - dist / (rp * 6)) * 0.12;
          sx -= (dx / dist) * lens * 2.5;
          sy -= (dy / dist) * lens * 2.5;
          sx += Math.cos(angle + Math.PI / 2) * orbit;
          sy += Math.sin(angle + Math.PI / 2) * orbit;
        }

        const twinkle = Math.sin(t * star.twinkleSpeed + star.phase) * 0.4 + 0.6;
        ctx.beginPath();
        ctx.arc(sx, sy, star.size * twinkle, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 245, 230, ${star.opacity * twinkle * (isDarkMode ? 1 : 0.8)})`;
        ctx.fill();
      });

      // === Back half of accretion disk (dim, redshifted) ===
      const diskAngle = t * 0.012;
      const backGrad = ctx.createRadialGradient(cx, cy, rp * 0.4, cx, cy, rp * 4.5);
      backGrad.addColorStop(0, 'rgba(200, 70, 25, 0.7)');
      backGrad.addColorStop(0.2, 'rgba(160, 50, 18, 0.4)');
      backGrad.addColorStop(0.4, 'rgba(130, 40, 12, 0.18)');
      backGrad.addColorStop(0.7, 'rgba(80, 30, 8, 0.06)');
      backGrad.addColorStop(1, 'rgba(10, 10, 15, 0)');

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(diskAngle + Math.PI);
      ctx.scale(4, 0.3);
      ctx.beginPath();
      ctx.arc(0, 0, rp * 0.7, 0, Math.PI, false);
      ctx.fillStyle = backGrad;
      ctx.fill();
      ctx.restore();

      // === Front half of accretion disk (bright, Doppler beamed) ===
      const frontGrad = ctx.createRadialGradient(cx, cy, rp * 0.35, cx, cy, rp * 4.8);
      frontGrad.addColorStop(0, 'rgba(255, 210, 90, 0.98)');
      frontGrad.addColorStop(0.1, 'rgba(255, 180, 70, 0.88)');
      frontGrad.addColorStop(0.25, 'rgba(240, 130, 50, 0.65)');
      frontGrad.addColorStop(0.45, 'rgba(200, 100, 35, 0.3)');
      frontGrad.addColorStop(0.7, 'rgba(140, 65, 22, 0.1)');
      frontGrad.addColorStop(1, 'rgba(10, 10, 15, 0)');

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(diskAngle);
      ctx.scale(4, 0.3);
      ctx.beginPath();
      ctx.arc(0, 0, rp * 0.72, 0, Math.PI, false);
      ctx.fillStyle = frontGrad;
      ctx.fill();
      ctx.restore();

      // === Inner bright ring (intense) ===
      const innerRing = ctx.createRadialGradient(cx, cy, rp * 0.3, cx, cy, rp * 0.85);
      innerRing.addColorStop(0, 'rgba(255, 230, 130, 0.9)');
      innerRing.addColorStop(0.3, 'rgba(255, 190, 90, 0.55)');
      innerRing.addColorStop(0.6, 'rgba(224, 120, 50, 0.3)');
      innerRing.addColorStop(1, 'rgba(10, 10, 15, 0)');
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(4, 0.3);
      ctx.beginPath();
      ctx.arc(0, 0, rp * 0.58, 0, Math.PI * 2);
      ctx.fillStyle = innerRing;
      ctx.fill();
      ctx.restore();

      // === Photon ring (bright, glowing) ===
      ctx.beginPath();
      ctx.arc(cx, cy, rp * 0.62, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 210, 110, ${0.35 + Math.sin(t * 0.05) * 0.18})`;
      ctx.lineWidth = 6;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, rp * 0.55, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 170, 70, ${0.25 + Math.sin(t * 0.05 + 1) * 0.12})`;
      ctx.lineWidth = 4;
      ctx.stroke();

      // === Event horizon (pure black) ===
      ctx.beginPath();
      ctx.arc(cx, cy, rp * 0.35, 0, Math.PI * 2);
      ctx.fillStyle = '#020202';
      ctx.fill();

      // Event horizon glow ring
      ctx.beginPath();
      ctx.arc(cx, cy, rp * 0.35, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 150, 50, ${0.55 + Math.sin(t * 0.04) * 0.25})`;
      ctx.lineWidth = 4;
      ctx.stroke();

      // === Relativistic jets (bright beams) ===
      const jetAlpha = (isDarkMode ? 0.3 : 0.18) + Math.sin(t * 0.03) * 0.18;
      const jetGrad1 = ctx.createLinearGradient(cx, cy - rp * 1.5, cx, cy - rp * 6);
      jetGrad1.addColorStop(0, `rgba(255, 190, 70, ${jetAlpha})`);
      jetGrad1.addColorStop(0.4, `rgba(255, 150, 50, ${jetAlpha * 0.5})`);
      jetGrad1.addColorStop(0.8, `rgba(224, 110, 46, ${jetAlpha * 0.2})`);
      jetGrad1.addColorStop(1, 'rgba(10, 10, 15, 0)');
      ctx.fillStyle = jetGrad1;
      ctx.fillRect(cx - 5, cy - rp * 6, 10, rp * 4.5);

      const jetGrad2 = ctx.createLinearGradient(cx, cy + rp * 1.5, cx, cy + rp * 6);
      jetGrad2.addColorStop(0, `rgba(255, 190, 70, ${jetAlpha})`);
      jetGrad2.addColorStop(0.4, `rgba(255, 150, 50, ${jetAlpha * 0.5})`);
      jetGrad2.addColorStop(0.8, `rgba(224, 110, 46, ${jetAlpha * 0.2})`);
      jetGrad2.addColorStop(1, 'rgba(10, 10, 15, 0)');
      ctx.fillStyle = jetGrad2;
      ctx.fillRect(cx - 5, cy + rp * 1.5, 10, rp * 4.5);

      // === Particle streams (spiraling in) ===
      if (particles.length < 250) {
        spawnParticles();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        const dx = cx - p.x;
        const dy = cy - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < rp * 0.38 || p.life > 220) {
          particles.splice(i, 1);
          continue;
        }

        const pull = 1.5 + (1 / (dist + 1)) * 80;
        p.angle += p.speed / dist;
        p.x += Math.cos(p.angle) * (p.speed * 0.3);
        p.y += Math.sin(p.angle) * (p.speed * 0.3);
        p.x += (dx / dist) * pull;
        p.y += (dy / dist) * pull;
        p.life++;

        const alpha = Math.max(0, (1 - p.life / 220) * (isDarkMode ? 0.9 : 0.7));
        const trail = 0.7;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
        ctx.globalAlpha = 1;

        // Trail
        ctx.beginPath();
        ctx.arc(p.x - (dx / dist) * 3, p.y - (dy / dist) * 3, p.size * alpha * trail, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha * trail;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // === Vignette ===
      const vignetteAlpha = isDarkMode ? 0.9 : 0.7;
      const vignette = ctx.createRadialGradient(cx, cy, rp * 3, cx, cy, Math.max(w, h) * 0.9);
      vignette.addColorStop(0, 'rgba(10, 10, 15, 0)');
      vignette.addColorStop(0.5, `rgba(10, 10, 15, ${isDarkMode ? 0.4 : 0.2})`);
      vignette.addColorStop(1, `rgba(10, 10, 15, ${vignetteAlpha})`);
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);

      animationId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-10"
      style={{ background: isDark ? '#0a0a0f' : '#f5f3f0' }}
    />
  );
}
