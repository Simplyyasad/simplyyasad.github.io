import { useEffect, useRef } from "react";

export type ThemeId = "obsidian" | "light" | "gold";

interface AmbientCanvasProps {
  theme: ThemeId;
}

const PALETTES: Record<ThemeId, [string, string, string]> = {
  obsidian: ["rgba(255,255,255,0.065)", "rgba(180,190,210,0.05)", "rgba(255,69,38,0.032)"],
  light: ["rgba(10,10,12,0.04)", "rgba(95,95,110,0.04)", "rgba(226,56,28,0.025)"],
  gold: ["rgba(212,180,131,0.095)", "rgba(145,115,75,0.06)", "rgba(255,235,200,0.03)"],
};

export function AmbientCanvas({ theme }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef<ThemeId>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const mouse = { x: width * 0.65, y: height * 0.35, tx: width * 0.65, ty: height * 0.35 };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let t = 0;
    const draw = () => {
      t += prefersReduced ? 0 : 0.0045;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      ctx.clearRect(0, 0, width, height);
      const colors = PALETTES[themeRef.current];
      const baseR = Math.max(width, height) * 0.44;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const sp = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      const orbs = [
        {
          x: mouse.x,
          y: mouse.y,
          r: baseR * (0.85 + Math.sin(sp * Math.PI) * 0.14),
          c: colors[0],
        },
        {
          x: width * (0.22 + sp * 0.56 + Math.sin(t * 0.9) * 0.1),
          y: height * (0.72 - sp * 0.35 + Math.cos(t * 0.7) * 0.12),
          r: baseR * 0.88,
          c: colors[1],
        },
        {
          x: width * (0.82 - sp * 0.52 + Math.cos(t * 0.65) * 0.1),
          y: height * (0.24 + sp * 0.45 + Math.sin(t * 0.85) * 0.1),
          r: baseR * 0.64,
          c: colors[2],
        },
      ];

      for (const o of orbs) {
        const g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
        g.addColorStop(0, o.c);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        raf = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />
    </>
  );
}
