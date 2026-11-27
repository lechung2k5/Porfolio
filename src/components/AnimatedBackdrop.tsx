import { useEffect, useRef } from 'react';
import type { Theme } from '../App';

interface AnimatedBackdropProps {
  theme: Theme;
}

interface GalaxyStar {
  angle: number;
  radius: number;
  armOffset: number;
  speed: number;
  size: number;
  color: string;
  twinklePhase: number;
  twinkleSpeed: number;
}

interface BgStar {
  x: number;
  y: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
}

export default function AnimatedBackdrop({ theme }: AnimatedBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const isDark = theme === 'dark';
    const darkPalette = ['#ffffff', '#bae6fd', '#38bdf8', '#818cf8', '#c084fc', '#fde68a'];
    const lightPalette = ['#0ea5e9', '#6366f1', '#8b5cf6', '#38bdf8', '#0284c7'];
    const palette = isDark ? darkPalette : lightPalette;

    // 1. Spiral Galaxy Stars (3 logarithmic arms)
    const arms = 3;
    const maxRadius = Math.max(width, height) * 0.62;
    const galaxyStars: GalaxyStar[] = Array.from({ length: 340 }, (_, i) => {
      const arm = i % arms;
      const t = Math.pow(Math.random(), 0.75);
      const radius = 18 + t * maxRadius;
      const spiralAngle = (arm / arms) * Math.PI * 2 + t * 4.2;
      const scatter = (Math.random() - 0.5) * (0.55 + t * 0.65);
      return {
        angle: spiralAngle + scatter,
        radius,
        armOffset: (Math.random() - 0.5) * 24,
        speed: (0.00018 + (1 - t) * 0.00045),
        size: Math.random() * 1.9 + 0.6,
        color: palette[Math.floor(Math.random() * palette.length)],
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.02 + Math.random() * 0.04,
      };
    });

    // 2. Deep Background Twinkling Stars
    const bgStars: BgStar[] = Array.from({ length: 160 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.4 + 0.4,
      alpha: Math.random() * 0.6 + 0.2,
      twinkleSpeed: 0.015 + Math.random() * 0.03,
      phase: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));

    // 3. Shooting Stars
    const meteors: ShootingStar[] = [];
    let meteorTimer = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw deep background twinkling stars
      for (const s of bgStars) {
        s.phase += s.twinkleSpeed;
        const a = s.alpha * (0.55 + 0.45 * Math.sin(s.phase)) * (isDark ? 1 : 0.35);
        ctx.globalAlpha = a;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw tilted Spiral Galaxy centered slightly right-top
      const cx = width * 0.54;
      const cy = height * 0.42;
      const tiltY = 0.56; // 3D galactic disc perspective tilt
      const discRot = -0.28;
      const cosR = Math.cos(discRot);
      const sinR = Math.sin(discRot);

      // Galactic Core Glow
      const coreGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, maxRadius * 0.34);
      if (isDark) {
        coreGrad.addColorStop(0, 'rgba(186, 230, 253, 0.24)');
        coreGrad.addColorStop(0.35, 'rgba(99, 102, 241, 0.12)');
        coreGrad.addColorStop(1, 'rgba(3, 5, 10, 0)');
      } else {
        coreGrad.addColorStop(0, 'rgba(14, 165, 233, 0.12)');
        coreGrad.addColorStop(0.4, 'rgba(99, 102, 241, 0.06)');
        coreGrad.addColorStop(1, 'rgba(248, 250, 252, 0)');
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, maxRadius * 0.34, 0, Math.PI * 2);
      ctx.fill();

      // Rotate & draw Spiral Galaxy stars
      for (const gs of galaxyStars) {
        gs.angle += gs.speed;
        gs.twinklePhase += gs.twinkleSpeed;

        const lx = Math.cos(gs.angle) * gs.radius;
        const ly = Math.sin(gs.angle) * gs.radius * tiltY + gs.armOffset * 0.4;

        const px = cx + (lx * cosR - ly * sinR);
        const py = cy + (lx * sinR + ly * cosR);

        if (px < -10 || px > width + 10 || py < -10 || py > height + 10) continue;

        const twinkle = 0.5 + 0.5 * Math.sin(gs.twinklePhase);
        ctx.globalAlpha = (isDark ? 0.85 : 0.4) * twinkle;
        ctx.fillStyle = gs.color;
        ctx.beginPath();
        ctx.arc(px, py, gs.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Spawn & animate shooting stars
      meteorTimer++;
      if (meteorTimer > 150 && Math.random() < 0.03 && meteors.length < 2) {
        meteorTimer = 0;
        meteors.push({
          x: Math.random() * width * 0.8,
          y: Math.random() * height * 0.35,
          vx: 8 + Math.random() * 5,
          vy: 4 + Math.random() * 3,
          len: 75 + Math.random() * 55,
          life: 0,
          maxLife: 45,
        });
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life++;
        const progress = m.life / m.maxLife;
        const alpha = Math.sin(progress * Math.PI) * (isDark ? 0.9 : 0.45);

        const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 8, m.y - m.vy * 8);
        grad.addColorStop(0, `rgba(224, 242, 254, ${alpha})`);
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');

        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - (m.vx / 10) * m.len, m.y - (m.vy / 10) * m.len);
        ctx.stroke();

        if (m.life >= m.maxLife) meteors.splice(i, 1);
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, [theme]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Deep Space Nebula Clouds */}
      <div className="absolute -top-40 left-1/4 w-[620px] h-[620px] rounded-full bg-indigo-600/15 dark:bg-indigo-600/20 blur-[150px] animate-pulse [animation-duration:9s]" />
      <div className="absolute top-1/3 -right-32 w-[540px] h-[540px] rounded-full bg-cyan-500/12 dark:bg-cyan-500/15 blur-[140px] animate-pulse [animation-duration:12s]" />
      <div className="absolute -bottom-40 left-1/6 w-[520px] h-[520px] rounded-full bg-purple-600/12 dark:bg-purple-600/16 blur-[150px] animate-pulse [animation-duration:11s]" />

      {/* Spiral Galaxy & Shooting Stars Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
