import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { CAPABILITIES, PROCESS_STEPS, PROFILE } from "../data/portfolio";
import { sfx } from "../lib/sound";
import { ParallaxFrame, ScrollBand } from "./ScrollMotion";

export function ServicesAbout() {
  const [openIdx, setOpenIdx] = useState<string | null>(null);

  return (
    <>
      <section className="section-pad section-rule" id="services" aria-labelledby="servicesHeading">
        <ScrollBand className="container" yOffset={42}>
          <div className="list-head">
            <div>
              <span className="section-kicker mono">Capabilities</span>
              <h2 className="section-title" id="servicesHeading">
                What I bring to the <span className="serif-it">timeline.</span>
              </h2>
            </div>
            <p>
              Built for creators and growing brands who want sharp short-form edits, clean pacing,
              and modern visual polish without agency bloat.
            </p>
          </div>

          <div className="editorial-list">
            {CAPABILITIES.map((cap, i) => {
              const isOpen = openIdx === cap.index;
              return (
                <motion.div
                  className={`editorial-row${isOpen ? " open" : ""}`}
                  key={cap.index}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: "some" }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button
                    type="button"
                    className="editorial-row-btn"
                    aria-expanded={isOpen}
                    onMouseEnter={() => sfx.playHover()}
                    onClick={() => {
                      sfx.playAccordion(!isOpen);
                      setOpenIdx(isOpen ? null : cap.index);
                    }}
                  >
                    <span className="mono" style={{ color: "var(--text-2)" }}>
                      {cap.index}
                    </span>
                    <span>
                      <span className="editorial-row-title">{cap.title}</span>
                      <span className="editorial-row-sub">{cap.subtitle}</span>
                    </span>
                    <span className="editorial-row-plus" aria-hidden="true">
                      <Plus size={16} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="editorial-expand"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="editorial-expand-inner">
                          <p>{cap.description}</p>
                          <div className="pill-list">
                            {cap.deliverables.map((d) => (
                              <span className="pill" key={d}>
                                {d}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          <div className="process-grid">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                className="process-card"
                key={step.index}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: "some" }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="mono" style={{ color: "var(--signal)" }}>
                  {step.index}
                </span>
                <h3>{step.label}</h3>
                <p>{step.detail}</p>
              </motion.div>
            ))}
          </div>
        </ScrollBand>
      </section>

      <section className="section-pad section-rule" id="about" aria-labelledby="aboutHeading">
        <ScrollBand className="container" yOffset={40}>
          <div className="about-layout">
            <div className="about-photo-frame">
              <ParallaxFrame distance={28}>
                <img
                  src={PROFILE.profileImage}
                  alt="Asad video editing workspace"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </ParallaxFrame>
              <div className="about-photo-cap mono">
                <span>{PROFILE.name}</span>
                <span>CAPCUT + REELS</span>
              </div>
            </div>

            <div className="about-copy">
              <span className="section-kicker mono">Behind the cuts</span>
              <h2 className="section-title" id="aboutHeading">
                Sharp instincts. <span className="serif-it">Obsessed</span> with detail.
              </h2>
              <p>
                I started editing strictly on mobile with <strong>CapCut</strong>, breaking down what
                actually makes a Reel hold attention — and teaching those tricks openly on Instagram
                at <strong>{PROFILE.handle}</strong>.
              </p>
              <p>
                Now scaling onto desktop alongside AI-assisted visual workflows, I care about one
                thing above everything else: clean rhythm, honest storytelling, and cuts that feel
                intentional down to the frame.
              </p>
              <div className="pill-list" style={{ marginTop: 8 }}>
                {[
                  "CapCut Mobile & Desktop",
                  "Short-Form Reels",
                  "Motion Graphics",
                  "Color Grading",
                  "AI Visuals",
                  "Editing Tips",
                ].map((tag) => (
                  <span className="pill" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ScrollBand>
      </section>
    </>
  );
}
