import { useEffect, useRef, useState } from "react";

/**
 * Minimal Lusion-style precision cursor:
 * Crisp dot + silky trailing hairline ring with mix-blend-mode: difference.
 * Expands subtly on interactive elements — zero text popup pills.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef(false);
  const downRef = useRef(false);
  const visibleRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    const onTouch = () => {
      visibleRef.current = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };
    window.addEventListener("touchstart", onTouch, { passive: true });
    return () => {
      mq.removeEventListener("change", update);
      window.removeEventListener("touchstart", onTouch);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove("has-cursor");
      return;
    }
    document.body.classList.add("has-cursor");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y, scale: 1 };
    let raf = 0;

    const checkHover = (target: Element | null) => {
      const hit = Boolean(target?.closest("a, button, [role='button'], input[type='range'], [data-cursor]"));
      hoverRef.current = hit;
      if (ringRef.current) {
        ringRef.current.classList.toggle("is-hover", hit);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        visibleRef.current = false;
        return;
      }
      pos.x = e.clientX;
      pos.y = e.clientY;
      visibleRef.current = true;
      checkHover(e.target as Element | null);
    };

    const onDown = () => {
      downRef.current = true;
    };

    const onUp = () => {
      downRef.current = false;
      checkHover(document.elementFromPoint(pos.x, pos.y));
    };

    const onLeave = () => {
      visibleRef.current = false;
    };

    const tick = () => {
      ring.x += (pos.x - ring.x) * 0.14;
      ring.y += (pos.y - ring.y) * 0.14;
      const targetScale = downRef.current ? 0.72 : hoverRef.current ? 1.55 : 1;
      ring.scale += (targetScale - ring.scale) * 0.18;

      const opacity = visibleRef.current ? "1" : "0";
      if (dotRef.current) {
        const dotScale = hoverRef.current ? 0.55 : downRef.current ? 1.35 : 1;
        dotRef.current.style.opacity = opacity;
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${dotScale})`;
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = opacity;
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) scale(${ring.scale})`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      document.body.classList.remove("has-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="cursor-root" aria-hidden="true">
      <div ref={dotRef} className="cursor-dot" style={{ opacity: 0 }} />
      <div ref={ringRef} className="cursor-ring" style={{ opacity: 0 }} />
    </div>
  );
}
