import { useEffect, useRef } from 'react';
import './DotMatrixHero.css';

export interface DotMatrixHeroProps {
  spacing?: number;
  dotRadius?: number;
  spotlightRadius?: number;
  baseAlpha?: number;
  activeAlpha?: number;
  className?: string;
}

export function DotMatrixHero({
  spacing = 32,
  dotRadius = 1.15,
  spotlightRadius = 220,
  baseAlpha = 0.13,
  activeAlpha = 0.55,
  className = '',
}: DotMatrixHeroProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isTouch =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(hover: none), (pointer: coarse)').matches;
    const mobileQuery =
      typeof window !== 'undefined' ? window.matchMedia('(max-width: 600px)') : null;

    // Mobile-only attenuation: wider spacing, smaller and quieter dots.
    // Desktop parameters remain unchanged.
    let effectiveSpacing = spacing;
    let effectiveRadius = dotRadius;
    let effectiveBaseAlpha = baseAlpha;
    let effectiveActiveAlpha = activeAlpha;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isInView = true;
    let rafId = 0;
    let running = false;

    const target = { x: -9999, y: -9999, active: 0 };
    const current = { x: -9999, y: -9999, active: 0 };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / effectiveSpacing) + 1;
      const rows = Math.ceil(height / effectiveSpacing) + 1;
      const offsetX = (width - (cols - 1) * effectiveSpacing) / 2;
      const offsetY = (height - (rows - 1) * effectiveSpacing) / 2;

      for (let r = 0; r < rows; r++) {
        const y = offsetY + r * effectiveSpacing;
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * effectiveSpacing;
          let boost = 0;

          if (current.active > 0.005) {
            const dist = Math.hypot(x - current.x, y - current.y);
            if (dist < spotlightRadius) {
              const t = 1 - dist / spotlightRadius;
              boost = t * t * current.active;
            }
          }

          const alpha = effectiveBaseAlpha + (effectiveActiveAlpha - effectiveBaseAlpha) * boost;
          const radius = effectiveRadius + boost * 0.9;

          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = () => {
      if (!isInView) {
        running = false;
        return;
      }

      const ease = 0.14;
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      current.active += (target.active - current.active) * ease;

      draw();

      const settled =
        Math.abs(target.active - current.active) < 0.005 &&
        Math.abs(target.x - current.x) < 0.5 &&
        Math.abs(target.y - current.y) < 0.5;

      if (!settled || target.active > 0.01) {
        rafId = requestAnimationFrame(tick);
      } else {
        current.active = 0;
        draw();
        running = false;
      }
    };

    const schedule = () => {
      if (!running && isInView && !isTouch && !prefersReduced) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const applyDensity = () => {
      const isMobile = mobileQuery?.matches ?? false;
      effectiveSpacing = isMobile ? 42 : spacing;
      effectiveRadius = isMobile ? 0.85 : dotRadius;
      effectiveBaseAlpha = isMobile ? 0.065 : baseAlpha;
      effectiveActiveAlpha = isMobile ? 0.065 : activeAlpha;
    };

    const resize = () => {
      applyDensity();
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isTouch || prefersReduced) return;
      const rect = container.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (inside) {
        const nextX = e.clientX - rect.left;
        const nextY = e.clientY - rect.top;
        if (current.active < 0.01) {
          current.x = nextX;
          current.y = nextY;
        }
        target.x = nextX;
        target.y = nextY;
        target.active = 1;
        schedule();
      } else if (target.active > 0) {
        target.active = 0;
        schedule();
      }
    };

    resize();
    mobileQuery?.addEventListener('change', resize);

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
        if (isInView && target.active > 0) schedule();
      },
      { threshold: 0 }
    );
    io.observe(container);

    if (!isTouch && !prefersReduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      mobileQuery?.removeEventListener('change', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [spacing, dotRadius, spotlightRadius, baseAlpha, activeAlpha]);

  return (
    <div
      ref={containerRef}
      className={`dot-matrix-hero${className ? ` ${className}` : ''}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="dot-matrix-hero__canvas" />
    </div>
  );
}

export default DotMatrixHero;
