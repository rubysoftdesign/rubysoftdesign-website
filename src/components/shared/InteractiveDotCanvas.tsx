import React, { useEffect, useRef } from 'react';

interface InteractiveDotCanvasProps {
  mode?: 'dark' | 'light';
  className?: string;
}

export const InteractiveDotCanvas: React.FC<InteractiveDotCanvasProps> = ({
  mode = 'dark',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -1000,
    y: -1000,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let rectLeft = 0;
    let rectTop = 0;
    const pitch = 24;
    const maxRadius = 95;
    const maxRadiusSq = maxRadius * maxRadius;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateRect = () => {
      const rect = canvas.getBoundingClientRect();
      rectLeft = rect.left;
      rectTop = rect.top;
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      updateRect();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', updateRect, { passive: true });

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX - rectLeft;
      mouseRef.current.y = e.clientY - rectTop;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseout', handleMouseLeave, { passive: true });

    let time = 0;
    let lastFrameTime = 0;
    let isPaused = document.hidden;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / pitch);
      const rows = Math.ceil(height / pitch);
      const mx = mouseRef.current.active ? mouseRef.current.x : -1000;
      const my = mouseRef.current.active ? mouseRef.current.y : -1000;

      for (let r = 0; r < rows; r++) {
        const y = r * pitch + pitch / 2;
        const dy = y - my;
        const dySq = dy * dy;

        for (let c = 0; c < cols; c++) {
          const x = c * pitch + pitch / 2;
          const dx = x - mx;
          const distSq = dx * dx + dySq;

          // Subtle ambient wave + cursor proximity excitation
          const wave = Math.sin(c * 0.25 + r * 0.2 + time) * 0.5 + 0.5;
          let radius = 1.1;
          let isRuby = false;
          let alpha = mode === 'dark' ? 0.14 + wave * 0.08 : 0.12 + wave * 0.06;

          if (distSq < maxRadiusSq) {
            const factor = 1 - Math.sqrt(distSq) / maxRadius;
            radius = 1.1 + factor * 2.4;
            alpha = Math.min(1, alpha + factor * 0.78);
            if (factor > 0.32) {
              isRuby = true;
            }
          } else if (wave > 0.96 && (c + r) % 7 === 0) {
            isRuby = true;
            alpha = mode === 'dark' ? 0.55 : 0.45;
            radius = 1.75;
          }

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          if (isRuby) {
            ctx.fillStyle = `rgba(219, 15, 39, ${alpha})`;
          } else if (mode === 'dark') {
            ctx.fillStyle = `rgba(247, 245, 246, ${alpha})`;
          } else {
            ctx.fillStyle = `rgba(36, 33, 36, ${alpha})`;
          }
          ctx.fill();
        }
      }
    };

    const render = (now: number) => {
      if (isPaused) return;

      // Throttle to ~30fps to prevent main-thread starvation / ANR
      if (now - lastFrameTime >= 33) {
        lastFrameTime = now;
        time += 0.032;
        drawFrame();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const handleVisibilityChange = () => {
      isPaused = document.hidden;
      if (!isPaused && !prefersReducedMotion) {
        lastFrameTime = performance.now();
        cancelAnimationFrame(animationFrameId);
        animationFrameId = requestAnimationFrame(render);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (prefersReducedMotion) {
      drawFrame();
    } else {
      animationFrameId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', updateRect);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseLeave);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${className}`}
      aria-hidden="true"
    />
  );
};
