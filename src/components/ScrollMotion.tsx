import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

interface ScrollBandProps {
  children: ReactNode;
  className?: string;
  yOffset?: number;
}

/**
 * Continuous scroll-driven section choreography.
 * Smoothly glides, subtly scales, and fades each section through the viewport
 * so scrolling from top to bottom feels like one uninterrupted camera move.
 */
export function ScrollBand({ children, className = "", yOffset = 46 }: ScrollBandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const y = useTransform(smooth, [0, 0.28, 0.72, 1], [yOffset, 0, 0, -yOffset * 0.55]);
  const scale = useTransform(smooth, [0, 0.25, 0.78, 1], [0.965, 1, 1, 0.98]);
  const opacity = useTransform(smooth, [0, 0.16, 0.86, 1], [0.35, 1, 1, 0.55]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, scale, opacity, willChange: "transform, opacity" }}>
        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  distance?: number;
}

/** Continuous camera-dolly parallax for media frames */
export function ParallaxFrame({ children, className = "", distance = 32 }: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const y = useTransform(smooth, [0, 1], [distance, -distance]);
  const scale = useTransform(smooth, [0, 0.5, 1], [1.07, 1.01, 1.06]);

  return (
    <div ref={ref} className={className} style={{ overflow: "hidden" }}>
      <motion.div
        style={{ y, scale, width: "100%", height: "100%", willChange: "transform" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
