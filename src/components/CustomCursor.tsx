import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    const onTouch = () => setVisible(false);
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
    const ring = { x: pos.x, y: pos.y };
    let raf = 0;

    const updateTargetLabel = (target: Element | null) => {
      const el = target as HTMLElement | null;
      const tagged = el?.closest("[data-cursor]") as HTMLElement | null;
      if (tagged) {
        setLabel(tagged.dataset.cursor || "");
      } else if (el?.closest("a, button, [role='button']")) {
        setLabel(" ");
      } else {
        setLabel("");
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        setVisible(false);
        return;
      }
      pos.x = e.clientX;
      pos.y = e.clientY;
      setVisible(true);
      updateTargetLabel(e.target as Element | null);
    };

    const onClick = () => {
      window.setTimeout(() => {
        updateTargetLabel(document.elementFromPoint(pos.x, pos.y));
      }, 60);
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      ring.x += (pos.x - ring.x) * 0.16;
      ring.y += (pos.y - ring.y) * 0.16;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      if (ringRef.current) {
        const w = label && label.trim().length > 0 ? 78 : label === " " ? 44 : 28;
        const h = label && label.trim().length > 0 ? 34 : w;
        ringRef.current.style.width = `${w}px`;
        ringRef.current.style.height = `${h}px`;
        ringRef.current.style.marginLeft = `${-w / 2}px`;
        ringRef.current.style.marginTop = `${-h / 2}px`;
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("click", onClick, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("click", onClick);
      document.removeEventListener("pointerleave", onLeave);
      document.body.classList.remove("has-cursor");
    };
  }, [enabled, label]);

  if (!enabled) return null;

  const isPill = label.trim().length > 0;

  return (
    <div className="cursor-root" aria-hidden="true">
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{ opacity: visible && !isPill ? 1 : 0 }}
      />
      <div
        ref={ringRef}
        className={`cursor-ring${isPill ? " active" : ""}`}
        style={{ opacity: visible ? 1 : 0 }}
      >
        {isPill ? label : ""}
      </div>
    </div>
  );
}
