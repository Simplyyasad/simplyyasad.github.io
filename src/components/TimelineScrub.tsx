import { useEffect, useRef, useState } from "react";
import { sfx } from "../lib/sound";

export function TimelineScrub() {
  const [progress, setProgress] = useState(0);
  const lastStepRef = useRef(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setProgress(p);

      // Subtle analog film-gate tick on every 10% timeline checkpoint
      const step = Math.floor(p * 10);
      if (step !== lastStepRef.current && window.scrollY > 40) {
        lastStepRef.current = step;
        sfx.playScrollTick();
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Maps scroll 0..1 to a 60s reel timeline at 24fps
  const totalFrames = Math.round(progress * 60 * 24);
  const secs = Math.floor(totalFrames / 24);
  const frames = totalFrames % 24;
  const tc = `00:00:${String(secs).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;

  return (
    <>
      <div className="timeline-bar" aria-hidden="true">
        <span className="timeline-tc">TC {tc}</span>
        <span className="timeline-tc">{Math.round(progress * 100)}%</span>
      </div>
      <div className="timeline-track" aria-hidden="true">
        <div className="timeline-fill" style={{ transform: `scaleX(${progress})` }} />
      </div>
    </>
  );
}
