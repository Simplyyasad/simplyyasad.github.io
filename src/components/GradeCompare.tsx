import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { sfx } from "../lib/sound";
import { ScrollBand } from "./ScrollMotion";

const MARQUEE_ITEMS = [
  "SHORT-FORM REELS",
  "CAPCUT MOBILE & DESKTOP",
  "MOTION GRAPHICS",
  "COLOR GRADING",
  "PRODUCT COMMERCIALS",
  "AI-ASSISTED ADS",
  "EDITING TIPS",
];

export function GradeCompare() {
  const [split, setSplit] = useState(52);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const lastTickVal = useRef(52);

  const { scrollYProgress } = useScroll({
    target: marqueeRef,
    offset: ["start end", "end start"],
  });
  const marqueeX = useTransform(useSpring(scrollYProgress, { stiffness: 100, damping: 24 }), [0, 1], [0, -180]);

  return (
    <>
      <div ref={marqueeRef} className="marquee-band" aria-hidden="true">
        <motion.div style={{ x: marqueeX, willChange: "transform" }}>
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span className="marquee-item" key={i}>
                {item}
                <i className="marquee-sep" />
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <section className="section-pad" id="grade" aria-labelledby="gradeHeading">
        <ScrollBand className="container" yOffset={44}>
          <div className="grade-grid">
            <div>
              <span className="section-kicker mono">Interactive Preview</span>
              <h2 className="section-title" id="gradeHeading">
                From flat <span className="serif-it">raw</span> to final frame.
              </h2>
              <p className="hero-copy" style={{ marginTop: 22 }}>
                Drag the divider to feel how contrast, warmth, and shadow control turn raw clips into
                a cohesive commercial look.
              </p>

              <div className="grade-meta-row">
                <div className="grade-stat">
                  <strong>24 FPS</strong>
                  <span>Cinema Motion</span>
                </div>
                <div className="grade-stat">
                  <strong>{Math.round(split)}%</strong>
                  <span>Compare Split</span>
                </div>
                <div className="grade-stat">
                  <strong>9:16 / 16:9</strong>
                  <span>Social Ready</span>
                </div>
              </div>
            </div>

            <div>
              <div className="grade-stage">
                <img
                  src="/images/jewelry-ad.jpg"
                  alt="Final color graded jewelry frame"
                  className="grade-layer grade-graded"
                  draggable={false}
                />
                <img
                  src="/images/jewelry-ad.jpg"
                  alt="Flat ungraded preview frame"
                  className="grade-layer grade-raw"
                  style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                  draggable={false}
                />

                <span className="grade-badge left">Flat / Raw</span>
                <span className="grade-badge right">Graded Look</span>

                <div className="grade-handle" style={{ left: `${split}%` }}>
                  <div className="grade-knob">
                    <MoveHorizontal size={18} />
                  </div>
                </div>

                <input
                  type="range"
                  id="gradeSlider"
                  min={5}
                  max={95}
                  value={split}
                  aria-label="Compare raw versus graded look"
                  className="grade-range-input"
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setSplit(val);
                    if (Math.abs(val - lastTickVal.current) >= 4) {
                      lastTickVal.current = val;
                      sfx.playSliderTick();
                    }
                  }}
                  onPointerDown={() => sfx.playClick()}
                />
              </div>
            </div>
          </div>
        </ScrollBand>
      </section>
    </>
  );
}
