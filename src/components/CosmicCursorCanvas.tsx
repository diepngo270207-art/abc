import { useEffect, useRef } from 'react';
import type { PaletteId } from '../data/portfolioData';

interface CosmicCursorCanvasProps {
  enabled: boolean;
  palette: PaletteId;
}

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  rotation: number;
  spin: number;
  kind: 'dot' | 'star' | 'ring';
  color: string;
}

interface AmbientStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  twinkleSpeed: number;
  depth: number;
  color: string;
}

function readPaletteColors(): {
  gold: string;
  cream: string;
  sage: string;
  soft: string;
} {
  const styles = getComputedStyle(document.documentElement);
  return {
    gold: styles.getPropertyValue('--accent-gold').trim() || '#9a8040',
    cream: styles.getPropertyValue('--bg-card').trim() || '#f6f1d8',
    sage: styles.getPropertyValue('--bg-sage').trim() || '#d8d6ab',
    soft: styles.getPropertyValue('--accent-soft').trim() || '#c99ca0',
  };
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerRadius: number,
  rotation: number
) {
  const innerRadius = outerRadius * 0.28;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (Math.PI / 4) * i;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function CosmicCursorCanvas({ enabled, palette }: CosmicCursorCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const colorsRef = useRef({
    gold: '#9a8040',
    cream: '#f6f1d8',
    sage: '#d8d6ab',
    soft: '#c99ca0',
  });

  useEffect(() => {
    colorsRef.current = readPaletteColors();
  }, [palette]);

  useEffect(() => {
    if (!enabled) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    colorsRef.current = readPaletteColors();

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pickColor = (idx: number) => {
      const c = colorsRef.current;
      const list = [c.gold, c.cream, c.soft, c.sage];
      return list[idx % list.length];
    };

    const starCount = width < 768 ? 28 : 54;
    const ambientStars: AmbientStar[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.18,
      radius: 1 + Math.random() * 2.1,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.012 + Math.random() * 0.022,
      depth: 0.4 + Math.random() * 0.9,
      color: pickColor(i),
    }));

    const trail: TrailParticle[] = [];
    const pointer = { x: width * 0.5, y: height * 0.4, active: false, lastX: 0, lastY: 0 };
    let tick = 0;
    let rafId = 0;

    const spawnTrail = (x: number, y: number, count: number, burst = false) => {
      const c = colorsRef.current;
      const paletteChoices = [c.gold, c.soft, c.gold, c.cream];
      for (let i = 0; i < count; i++) {
        if (trail.length > 140) trail.shift();
        const angle = burst
          ? (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35
          : Math.random() * Math.PI * 2;
        const speed = burst ? 1.2 + Math.random() * 2.4 : 0.25 + Math.random() * 0.95;
        const roll = Math.random();
        trail.push({
          x: x + (burst ? 0 : (Math.random() - 0.5) * 8),
          y: y + (burst ? 0 : (Math.random() - 0.5) * 8),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (burst ? 0.1 : 0.28),
          size: roll > 0.55 ? 4.5 + Math.random() * 4.2 : 1.6 + Math.random() * 2.2,
          life: 0,
          maxLife: burst ? 44 + Math.random() * 26 : 32 + Math.random() * 24,
          rotation: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.08,
          kind: roll > 0.55 ? 'star' : 'dot',
          color: paletteChoices[Math.floor(Math.random() * paletteChoices.length)],
        });
      }
      if (burst) {
        trail.push({
          x,
          y,
          vx: 0,
          vy: 0,
          size: 10,
          life: 0,
          maxLife: 34,
          rotation: 0,
          spin: 0,
          kind: 'ring',
          color: c.gold,
        });
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const dx = e.clientX - pointer.lastX;
      const dy = e.clientY - pointer.lastY;
      const dist = Math.hypot(dx, dy);
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      if (dist > 7) {
        const count = Math.min(3, Math.max(1, Math.floor(dist / 16)));
        spawnTrail(e.clientX, e.clientY, count, false);
        pointer.lastX = e.clientX;
        pointer.lastY = e.clientY;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      spawnTrail(e.clientX, e.clientY, 12, true);
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      const c = colorsRef.current;

      // Subtle glowing halo softly following pointer
      if (pointer.active) {
        const halo = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 92);
        halo.addColorStop(0, `${c.gold}24`);
        halo.addColorStop(0.5, `${c.soft}10`);
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 92, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ambient drifting stars & subtle constellation connections near cursor
      const nearbyStars: AmbientStar[] = [];
      for (let i = 0; i < ambientStars.length; i++) {
        const s = ambientStars[i];
        s.x += s.vx * s.depth;
        s.y += s.vy * s.depth;

        if (s.x < -12) s.x = width + 12;
        if (s.x > width + 12) s.x = -12;
        if (s.y < -12) s.y = height + 12;
        if (s.y > height + 12) s.y = -12;

        // Gentle magnetic repulsion/swirl around cursor
        if (pointer.active) {
          const dx = s.x - pointer.x;
          const dy = s.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 175) {
            nearbyStars.push(s);
            if (dist > 14 && dist < 120) {
              const force = ((120 - dist) / 120) * 0.22;
              s.x += (dx / dist) * force;
              s.y += (dy / dist) * force;
            }
          }
        }

        const twinkle = 0.28 + 0.52 * (0.5 + 0.5 * Math.sin(tick * s.twinkleSpeed + s.phase));
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = c.gold;
        if (i % 3 === 0) {
          drawFourPointStar(ctx, s.x, s.y, s.radius * 2.1, s.phase + tick * 0.004);
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Constellation hairline threads around cursor
      if (pointer.active && nearbyStars.length > 0) {
        ctx.lineWidth = 0.8;
        ctx.strokeStyle = c.gold;
        for (let i = 0; i < nearbyStars.length; i++) {
          const a = nearbyStars[i];
          const distPointer = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          ctx.globalAlpha = Math.max(0, (1 - distPointer / 175) * 0.26);
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(a.x, a.y);
          ctx.stroke();

          for (let j = i + 1; j < nearbyStars.length; j++) {
            const b = nearbyStars[j];
            const distPair = Math.hypot(a.x - b.x, a.y - b.y);
            if (distPair < 105) {
              ctx.globalAlpha = Math.max(0, (1 - distPair / 105) * 0.2);
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      // Cursor trail & burst particles
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          trail.splice(i, 1);
          continue;
        }
        const progress = p.life / p.maxLife;
        const alpha = (1 - progress) * (1 - progress * 0.35);

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.rotation += p.spin;

        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        if (p.kind === 'ring') {
          const radius = p.size + progress * 38;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = Math.max(0.5, 1.5 * (1 - progress));
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.stroke();
        } else if (p.kind === 'star') {
          ctx.fillStyle = p.color;
          drawFourPointStar(ctx, p.x, p.y, p.size * (1 - progress * 0.45), p.rotation);
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.4, p.size * (1 - progress * 0.5)), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 no-print"
    />
  );
}
