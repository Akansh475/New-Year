import { useEffect, useRef } from 'react';
import './FireworksCanvas.css';

interface FireworksCanvasProps {
  paused?: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  radius: number;
  color: string;
}

interface Rocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  color: string;
}

const PALETTE = [
  '244, 246, 250', // soft white
  '214, 224, 238', // museum silver
  '228, 212, 184', // muted champagne
  '196, 212, 234', // moonlight blue-silver
];

/**
 * Restrained, cinematic midnight-silver fireworks rendered on canvas.
 * Intentionally graceful and low-flash for elegance and accessibility.
 */
export function FireworksCanvas({ paused = false }: FireworksCanvasProps) {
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
    let rafId: number | null = null;
    let launchTimer = 0;

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnBurst = (x: number, y: number, color: string) => {
      if (sparks.length > 260) return;
      const count = width < 640 ? 34 : 52;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 0.75 + Math.random() * 2.4;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.92,
          decay: 0.0085 + Math.random() * 0.008,
          radius: 0.9 + Math.random() * 1.4,
          color,
        });
      }
      // Delicate soft center bloom
      for (let j = 0; j < 10; j += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 0.75;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.85,
          decay: 0.012,
          radius: 1.4,
          color: PALETTE[0],
        });
      }
    };

    const drawStaticStarburst = () => {
      ctx.clearRect(0, 0, width, height);
      const samples = [
        { x: width * 0.24, y: height * 0.26, r: 58, c: PALETTE[1] },
        { x: width * 0.74, y: height * 0.22, r: 68, c: PALETTE[2] },
      ];
      for (const s of samples) {
        for (let i = 0; i < 24; i += 1) {
          const angle = (Math.PI * 2 * i) / 24;
          const x2 = s.x + Math.cos(angle) * s.r;
          const y2 = s.y + Math.sin(angle) * s.r;
          const grad = ctx.createLinearGradient(s.x, s.y, x2, y2);
          grad.addColorStop(0, `rgba(${s.c}, 0.55)`);
          grad.addColorStop(1, `rgba(${s.c}, 0)`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      }
    };

    const launchRocket = () => {
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      rockets.push({
        x: width * (0.14 + Math.random() * 0.72),
        y: height * 0.82,
        vy: -(4.2 + Math.random() * 1.9),
        targetY: height * (0.14 + Math.random() * 0.3),
        color,
      });
    };

    resize();

    if (pausedRef.current) {
      drawStaticStarburst();
      const handlePausedResize = () => {
        resize();
        drawStaticStarburst();
      };
      window.addEventListener('resize', handlePausedResize);
      return () => window.removeEventListener('resize', handlePausedResize);
    }

    // Immediate graceful opening pair of silver bursts
    spawnBurst(width * 0.28, height * 0.24, PALETTE[1]);
    spawnBurst(width * 0.72, height * 0.28, PALETTE[2]);

    const step = (time: number) => {
      if (pausedRef.current || document.hidden) {
        if (pausedRef.current) drawStaticStarburst();
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      if (time - launchTimer > 1950 + Math.random() * 1100 && rockets.length < 3) {
        launchTimer = time;
        launchRocket();
      }

      // Update & draw rising rockets
      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.y += r.vy;
        r.vy *= 0.992;

        ctx.strokeStyle = `rgba(${r.color}, 0.55)`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x, r.y + 18);
        ctx.stroke();

        ctx.fillStyle = `rgba(244, 246, 250, 0.9)`;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 1.5, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY) {
          spawnBurst(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      // Update & draw willow sparks
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.986;
        s.vy = s.vy * 0.986 + 0.022;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.radius * 3.4);
        glow.addColorStop(0, `rgba(${s.color}, ${s.alpha})`);
        glow.addColorStop(0.5, `rgba(${s.color}, ${s.alpha * 0.3})`);
        glow.addColorStop(1, `rgba(${s.color}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (!pausedRef.current && rafId === null) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    const handleResize = () => {
      resize();
    };
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [paused]);

  return (
    <canvas
      ref={canvasRef}
      className="fireworks-canvas"
      aria-hidden="true"
    />
  );
}
