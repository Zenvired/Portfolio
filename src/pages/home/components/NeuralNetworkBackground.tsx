import { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  pulsePhase: number;
  pulseSpeed: number;
  connections: number[];
}

export default function NeuralNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const nodes: Node[] = [];
    const dataParticles: Array<{ x: number; y: number; targetNode: number; progress: number; speed: number }> = [];

    const W = () => window.innerWidth;
    const H = () => window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = W();
      const h = H();
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const initNodes = () => {
      nodes.length = 0;
      const w = W();
      const h = H();
      const nodeCount = Math.floor((w * h) / 35000);
      const maxNodes = Math.min(nodeCount, 50);

      for (let i = 0; i < maxNodes; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: 3 + Math.random() * 5,
          opacity: 0.3 + Math.random() * 0.4,
          pulsePhase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.02 + Math.random() * 0.03,
          connections: [],
        });
      }

      // Assign connections
      nodes.forEach((node, i) => {
        const nearby = nodes
          .map((n, idx) => ({ idx, dist: Math.hypot(n.x - node.x, n.y - node.y) }))
          .filter((n) => n.dist < 250 && n.idx !== i)
          .sort((a, b) => a.dist - b.dist)
          .slice(0, 3)
          .map((n) => n.idx);
        node.connections = nearby;
      });
    };

    const spawnDataParticle = () => {
      if (nodes.length < 2) return;
      const fromIdx = Math.floor(Math.random() * nodes.length);
      const node = nodes[fromIdx];
      const toIdx = node.connections[Math.floor(Math.random() * node.connections.length)];
      if (toIdx === undefined) return;
      dataParticles.push({
        x: node.x,
        y: node.y,
        targetNode: toIdx,
        progress: 0,
        speed: 0.01 + Math.random() * 0.02,
      });
    };

    const draw = () => {
      const t = timeRef.current++;
      const w = W();
      const h = H();

      ctx.clearRect(0, 0, w, h);

      // === Warm cream background ===
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#faf8f5');
      bg.addColorStop(0.5, '#f5f0ea');
      bg.addColorStop(1, '#f0ebe5');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // === Subtle warm gradient overlay ===
      const warmOverlay = ctx.createRadialGradient(w * 0.3, h * 0.3, 0, w * 0.3, h * 0.3, w * 0.6);
      warmOverlay.addColorStop(0, 'rgba(224, 96, 46, 0.04)');
      warmOverlay.addColorStop(0.5, 'rgba(212, 147, 63, 0.02)');
      warmOverlay.addColorStop(1, 'rgba(224, 96, 46, 0)');
      ctx.fillStyle = warmOverlay;
      ctx.fillRect(0, 0, w, h);

      // === Second warm spot ===
      const warmOverlay2 = ctx.createRadialGradient(w * 0.7, h * 0.7, 0, w * 0.7, h * 0.7, w * 0.5);
      warmOverlay2.addColorStop(0, 'rgba(212, 147, 63, 0.03)');
      warmOverlay2.addColorStop(1, 'rgba(212, 147, 63, 0)');
      ctx.fillStyle = warmOverlay2;
      ctx.fillRect(0, 0, w, h);

      // Update node positions
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 50 || node.x > w - 50) node.vx *= -1;
        if (node.y < 50 || node.y > h - 50) node.vy *= -1;
      });

      // === Draw connections ===
      nodes.forEach((node) => {
        node.connections.forEach((targetIdx) => {
          const target = nodes[targetIdx];
          if (!target) return;

          const dist = Math.hypot(target.x - node.x, target.y - node.y);
          const maxDist = 250;
          const alpha = Math.max(0, 1 - dist / maxDist) * 0.15;

          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(target.x, target.y);
          ctx.strokeStyle = `rgba(224, 96, 46, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        });
      });

      // === Draw data particles flowing along connections ===
      if (t % 8 === 0) spawnDataParticle();

      for (let i = dataParticles.length - 1; i >= 0; i--) {
        const p = dataParticles[i];
        const target = nodes[p.targetNode];
        if (!target) {
          dataParticles.splice(i, 1);
          continue;
        }

        p.progress += p.speed;
        if (p.progress >= 1) {
          dataParticles.splice(i, 1);
          continue;
        }

        const px = p.x + (target.x - p.x) * p.progress;
        const py = p.y + (target.y - p.y) * p.progress;

        const alpha = Math.sin(p.progress * Math.PI) * 0.8;

        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 96, 46, ${alpha})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, 8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 96, 46, ${alpha * 0.2})`;
        ctx.fill();
      }

      // === Draw nodes ===
      nodes.forEach((node) => {
        const pulse = Math.sin(t * node.pulseSpeed + node.pulsePhase) * 0.3 + 0.7;
        const currentRadius = node.radius * pulse;

        // Outer glow
        ctx.beginPath();
        ctx.arc(node.x, node.y, currentRadius * 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 96, 46, ${node.opacity * 0.08})`;
        ctx.fill();

        // Middle ring
        ctx.beginPath();
        ctx.arc(node.x, node.y, currentRadius * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 147, 63, ${node.opacity * 0.15})`;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(node.x, node.y, currentRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 96, 46, ${node.opacity * pulse})`;
        ctx.fill();

        // Bright center dot
        ctx.beginPath();
        ctx.arc(node.x, node.y, currentRadius * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 200, 150, ${node.opacity * pulse * 0.6})`;
        ctx.fill();
      });

      // === Floating hexagons (subtle) ===
      const hexCount = 5;
      for (let i = 0; i < hexCount; i++) {
        const hx = (w * 0.2 + (w * 0.6) * ((i * 137.5) % 1)) % w;
        const hy = (h * 0.15 + (h * 0.7) * ((i * 0.73 + t * 0.0003) % 1)) % h;
        const size = 20 + i * 8;
        const alpha = 0.04 + Math.sin(t * 0.01 + i) * 0.02;

        drawHexagon(ctx, hx, hy, size, `rgba(224, 96, 46, ${alpha})`);
      }

      // === Floating circles (subtle) ===
      for (let i = 0; i < 4; i++) {
        const cx = (w * 0.1 + (w * 0.8) * ((i * 0.37 + t * 0.0002) % 1)) % w;
        const cy = (h * 0.2 + (h * 0.6) * ((i * 0.53) % 1)) % h;
        const radius = 40 + i * 20;
        const alpha = 0.03 + Math.sin(t * 0.008 + i * 2) * 0.015;

        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(212, 147, 63, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      animationId = requestAnimationFrame(draw);
    };

    const drawHexagon = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const px = x + size * Math.cos(angle);
        const py = y + size * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    resize();
    window.addEventListener('resize', resize);
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-10"
      style={{ background: '#faf8f5' }}
    />
  );
}