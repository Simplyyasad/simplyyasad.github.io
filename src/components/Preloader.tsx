import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

interface PreloaderProps {
  visible: boolean;
  onEnter: (withSound: boolean) => void;
}

export function Preloader({ visible, onEnter }: PreloaderProps) {
  const [count, setCount] = useState(0);
  const ready = count >= 100;

  useEffect(() => {
    if (!visible) return;
    document.body.style.overflow = "hidden";
    let frame = 0;
    const total = 44; // ~0.75s crisp frame ramp
    const id = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(1, frame / total);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));
      if (progress >= 1) window.clearInterval(id);
    }, 18);
    return () => {
      window.clearInterval(id);
      document.body.style.overflow = "";
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] } }}
          role="dialog"
          aria-label="Enter portfolio"
        >
          <div className="preloader-top mono">
            <span>ASAD / @ASADXEDITSS</span>
            <span>24 FPS · REELS</span>
          </div>

          <div className="preloader-center">
            <motion.div
              className="preloader-count"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              {String(count).padStart(2, "0")}
            </motion.div>

            <div className="preloader-bar" aria-hidden="true">
              <motion.i
                animate={{ scaleX: count / 100 }}
                transition={{ ease: "linear", duration: 0.08 }}
              />
            </div>

            <motion.div
              className="preloader-actions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: ready ? 1 : 0.35, y: ready ? 0 : 6 }}
              transition={{ duration: 0.35 }}
            >
              <button
                type="button"
                id="enterWithSound"
                className="btn btn-primary"
                onClick={() => onEnter(true)}
                data-cursor="SOUND"
              >
                <Volume2 size={14} /> Enter with Sound
              </button>
              <button
                type="button"
                id="enterMuted"
                className="btn btn-ghost"
                onClick={() => onEnter(false)}
                data-cursor="ENTER"
              >
                <VolumeX size={14} /> Enter Muted
              </button>
            </motion.div>
          </div>

          <div className="preloader-bottom mono">
            <span>PORTFOLIO 2026–27</span>
            <span>{ready ? "READY TO ROLL" : "LOADING FRAMES"}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
