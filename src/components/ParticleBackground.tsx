import { useEffect, useRef } from 'react';
import './ParticleBackground.css';

interface ParticleBackgroundProps {
  paused?: boolean;
  intense?: boolean;
}

interface StarParticle {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  driftX: number;
  driftY: number;
  kind: 'star' | 'mote';
}

function createParticles(width: number, height: number): StarParticle[] {
  const area = width * height;
  const count = Math.min(96, Math.max(40, Math.round(area / 17000)));
  const particles: StarParticle[] = [];

  for (let i = 0; i < count; i += 1) {
    const isMote = i % 3 === 0;
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: isMote ? 0.9 + Math.random() * 1.45 : 0.45 + Math.random() * 1.05,
      baseAlpha: isMote ? 0.14 + Math.random() * 0.24 : 0.2 + Math.random() * 0.52,
      twinkleSpeed: isMote ? 0.4 + Math.random() * 0.6 : 0.6 + Math.random() * 1.3,
      twinklePhase: Math.random() * Math.PI * 2,
      driftX: isMote ? (Math.random() - 0.5) * 0.12 : (Math.random() - 0.5) * 0.025,
      driftY: isMote ? -0.06 - Math.random() * 0.14 : -0.01 - Math.random() * 0.03,
      kind: isMote ? 'mote' : 'star',
    });
  }

  return particles;
}

export function ParticleBackground({
  paused = false,
  intense = false,
}: ParticleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: StarParticle[] = [];
    let rafId: number | null = null;
    let lastTime = performance.now();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const drawFrame = (time: number, shouldAdvance: boolean) => {
      const dt = Math.min(64, Math.max(0, time - lastTime)) / 16.67;
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      const seconds = time * 0.001;
      for (const p of particles) {
        if (shouldAdvance) {
          p.x += p.driftX * dt;
          p.y += p.driftY * dt;

          if (p.y < -12) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 10;
          if (p.x > width + 12) p.x = -10;
        }

        const twinkle =
          0.62 + 0.38 * Math.sin(seconds * p.twinkleSpeed + p.twinklePhase);
        const alpha = p.baseAlpha * (shouldAdvance ? twinkle : 0.85);

        if (p.kind === 'mote') {
          const glow = ctx.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            p.radius * 3.8
          );
          glow.addColorStop(0, `rgba(226, 234, 245, ${alpha})`);
          glow.addColorStop(0.45, `rgba(197, 206, 218, ${alpha * 0.38})`);
          glow.addColorStop(1, 'rgba(197, 206, 218, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3.8, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(235, 241, 250, ${alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();

          // Subtle four-point sparkle on the brightest stars
          if (p.radius > 1.25 && alpha > 0.42) {
            ctx.strokeStyle = `rgba(225, 234, 247, ${alpha * 0.45})`;
            ctx.lineWidth = 0.6;
            const arm = p.radius * 3.2;
            ctx.beginPath();
            ctx.moveTo(p.x - arm, p.y);
            ctx.lineTo(p.x + arm, p.y);
            ctx.moveTo(p.x, p.y - arm);
            ctx.lineTo(p.x, p.y + arm);
            ctx.stroke();
          }
        }
      }
    };

    const tick = (time: number) => {
      if (document.hidden) {
        rafId = null;
        return;
      }
      drawFrame(time, !pausedRef.current);
      if (!pausedRef.current) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    resize();
    drawFrame(performance.now(), false);

    if (!pausedRef.current && !document.hidden) {
      rafId = window.requestAnimationFrame(tick);
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (!pausedRef.current && rafId === null) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      resize();
      drawFrame(performance.now(), false);
    };

    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [paused]);

  return (
    <canvas
      ref={canvasRef}
      className={`particle-background${intense ? ' particle-background--intense' : ''}`}
      aria-hidden="true"
    />
  );
}
