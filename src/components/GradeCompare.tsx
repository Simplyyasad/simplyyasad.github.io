import { useState } from "react";
import { motion } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { sfx } from "../lib/sound";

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

  return (
    <>
      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span className="marquee-item" key={i}>
              {item}
              <i className="marquee-sep" />
            </span>
          ))}
        </div>
      </div>

      <section className="section-pad" id="grade" aria-labelledby="gradeHeading">
        <div className="container grade-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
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
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grade-stage" data-cursor="DRAG">
              {/* Base Graded Image */}
              <img
                src="/images/jewelry-ad.jpg"
                alt="Final color graded jewelry frame"
                className="grade-layer grade-graded"
                draggable={false}
              />
              {/* Clipped Flat/Log Raw Preview */}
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
                onChange={(e) => setSplit(Number(e.target.value))}
                onPointerDown={() => sfx.playClick()}
              />
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
