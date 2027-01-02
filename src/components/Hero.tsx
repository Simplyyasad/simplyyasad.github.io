import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";
import { PROFILE, PROJECTS, type ProjectItem } from "../data/portfolio";
import { sfx } from "../lib/sound";

interface HeroProps {
  ready: boolean;
  onOpenProject: (project: ProjectItem) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ ready, onOpenProject }: HeroProps) {
  const featured = PROJECTS[0];
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const titleY = useTransform(smooth, [0, 1], [0, -78]);
  const titleOpacity = useTransform(smooth, [0, 0.85], [1, 0.18]);
  const sideY = useTransform(smooth, [0, 1], [0, -38]);
  const sideScale = useTransform(smooth, [0, 1], [1, 0.94]);

  return (
    <section ref={sectionRef} className="hero" id="top" aria-label="Introduction">
      <div className="container">
        <motion.div
          className="hero-top-meta mono"
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span>{PROFILE.name} · {PROFILE.handle}</span>
          <span className="rec-status">
            <i className="rec-dot" aria-hidden="true" />
            {PROFILE.status}
          </span>
        </motion.div>

        <div className="hero-center">
          <motion.div style={{ y: titleY, opacity: titleOpacity, willChange: "transform, opacity" }}>
            <h1 className="hero-title">
              {[
                <>CRAFTING</>,
                <>
                  <span className="serif-it">motion</span> THAT
                </>,
                <>STOPS THE</>,
                <>SCROLL.</>,
              ].map((line, i) => (
                <span className="hero-line" key={i}>
                  <motion.span
                    className="hero-line-inner"
                    initial={{ y: "108%" }}
                    animate={ready ? { y: "0%" } : { y: "108%" }}
                    transition={{ duration: 0.85, delay: 0.1 + i * 0.08, ease: EASE }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
          </motion.div>

          <motion.div
            className="hero-side"
            style={{ y: sideY, scale: sideScale, willChange: "transform" }}
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.75, delay: 0.35, ease: EASE }}
          >
            <p className="hero-copy">
              Short-form Reels, product spots, motion graphics, and practical CapCut editing tips
              built for creators and modern brands.
            </p>

            <div className="hero-cta-row">
              <a
                href="#work"
                className="btn btn-primary"
                onMouseEnter={() => sfx.playHover()}
                onClick={() => sfx.playClick()}
              >
                Selected Work <ArrowUpRight size={15} />
              </a>
              <a
                href="#tips"
                className="btn btn-ghost"
                onMouseEnter={() => sfx.playHover()}
                onClick={() => sfx.playClick()}
              >
                Editing Tips
              </a>
            </div>

            <button
              type="button"
              id="heroFeaturedBtn"
              className="hero-reel-preview"
              onMouseEnter={() => sfx.playHover()}
              onClick={() => {
                sfx.playWhoosh();
                onOpenProject(featured);
              }}
              aria-label={`Play featured edit: ${featured.title}`}
            >
              <div className="hero-reel-thumb">
                <img src={featured.thumbnail} alt={featured.title} />
              </div>
              <div className="hero-reel-info">
                <span>Featured Cut · 01</span>
                <strong>{featured.title}</strong>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "var(--signal)" }}>
                  <Play size={10} fill="currentColor" /> Watch Reel
                </span>
              </div>
            </button>
          </motion.div>
        </div>

        <motion.div
          className="hero-bottom-meta mono"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          <span className="scroll-cue">
            <ArrowDown size={13} /> Scroll to explore
          </span>
          <span>CAPCUT MOBILE + DESKTOP · {PROFILE.location.toUpperCase()}</span>
        </motion.div>
      </div>
    </section>
  );
}
