import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { EDITING_TIPS, PROFILE } from "../data/portfolio";
import { sfx } from "../lib/sound";
import { ScrollBand } from "./ScrollMotion";

export function TipsSection() {
  const [openIdx, setOpenIdx] = useState<string | null>(EDITING_TIPS[0].index);

  return (
    <section className="section-pad section-rule" id="tips" aria-labelledby="tipsHeading">
      <ScrollBand className="container" yOffset={42}>
        <div className="list-head">
          <div>
            <span className="section-kicker mono">{PROFILE.handle} · Creator Lab</span>
            <h2 className="section-title" id="tipsHeading">
              CapCut <span className="serif-it">tips</span> &amp; breakdowns.
            </h2>
          </div>

          <p>
            I share bite-sized editing lessons on Instagram — hooks, speed ramps, clean sound
            layering, and readable captions that actually keep people watching.
          </p>
        </div>

        <div className="editorial-list">
          {EDITING_TIPS.map((tip, i) => {
            const isOpen = openIdx === tip.index;
            return (
              <motion.div
                className={`editorial-row${isOpen ? " open" : ""}`}
                key={tip.index}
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
                    setOpenIdx(isOpen ? null : tip.index);
                  }}
                >
                  <span className="mono" style={{ color: "var(--text-2)" }}>
                    {tip.index}
                  </span>
                  <span>
                    <span className="editorial-row-title">{tip.title}</span>
                    <span className="editorial-row-sub">{tip.summary}</span>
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
                        <p>{tip.breakdown}</p>
                        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
                          <span className="pill">{tip.category}</span>
                          <a
                            href={PROFILE.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mono"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 5,
                              color: "var(--text)",
                              borderBottom: "1px solid var(--signal)",
                              paddingBottom: 2,
                            }}
                            onMouseEnter={() => sfx.playHover()}
                            onClick={() => sfx.playClick()}
                          >
                            Watch on Instagram <ArrowUpRight size={12} />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </ScrollBand>
    </section>
  );
}
