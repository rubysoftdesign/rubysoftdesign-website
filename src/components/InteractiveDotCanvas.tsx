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

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    const pitch = 24;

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
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseout', handleMouseLeave);

    let time = 0;
    const render = () => {
      time += 0.018;
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / pitch);
      const rows = Math.ceil(height / pitch);
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * pitch + pitch / 2;
          const y = r * pitch + pitch / 2;

          const dx = x - mx;
          const dy = y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxRadius = 95;

          // Subtle ambient wave + cursor proximity excitation
          const wave = Math.sin(c * 0.25 + r * 0.2 + time) * 0.5 + 0.5;
          let radius = 1.1;
          let isRuby = false;
          let alpha = mode === 'dark' ? 0.14 + wave * 0.08 : 0.12 + wave * 0.06;

          if (dist < maxRadius) {
            const factor = 1 - dist / maxRadius;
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

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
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
