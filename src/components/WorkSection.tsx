import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import {
  PROFILE,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "../data/portfolio";
import { sfx } from "../lib/sound";
import { ScrollBand } from "./ScrollMotion";

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

interface WorkSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Reels",
  "Commercial",
  "Motion",
  "AI Ads",
];

export function WorkSection({ onOpenProject }: WorkSectionProps) {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");

  const visibleProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section className="section-pad section-rule" id="work" aria-labelledby="workHeading">
      <ScrollBand className="container" yOffset={42}>
        <div className="work-header">
          <div>
            <span className="section-kicker mono">Archive · 2026</span>
            <h2 className="section-title" id="workHeading">
              Selected <span className="serif-it">works.</span>
            </h2>
          </div>

          <div className="filter-row" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  id={`filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`filter-btn${active ? " active" : ""}`}
                  onMouseEnter={() => sfx.playHover()}
                  onClick={() => {
                    sfx.playFilter();
                    setFilter(cat);
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="workFilterPill"
                      className="filter-pill-bg"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="work-grid">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, i) => (
              <motion.article
                key={project.id}
                layout
                className="work-card"
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                viewport={{ once: false, amount: "some" }}
                transition={{
                  duration: 0.6,
                  delay: (i % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <button
                  type="button"
                  className="work-card-btn"
                  onMouseEnter={() => sfx.playHover()}
                  onClick={() => {
                    sfx.playWhoosh();
                    onOpenProject(project);
                  }}
                  aria-label={`Open project: ${project.title}`}
                >
                  <div className={`work-media ${project.fit === "cover" ? "is-cover" : "is-frame"}`}>
                    <div className="work-media-top">
                      <span className="media-chip">{project.index}</span>
                      <span className="media-chip">{project.aspectLabel}</span>
                    </div>

                    {project.fit === "cover" ? (
                      <img src={project.thumbnail} alt={project.title} />
                    ) : (
                      <>
                        <img
                          src={project.thumbnail}
                          alt=""
                          aria-hidden="true"
                          className="work-ambient"
                        />
                        <div className="work-frame-wrap">
                          <img src={project.thumbnail} alt={project.title} />
                        </div>
                      </>
                    )}

                    <span className="work-play-badge" aria-hidden="true">
                      <Play size={16} fill="currentColor" style={{ marginLeft: 2 }} />
                    </span>
                  </div>

                  <div className="work-body">
                    <div className="work-meta-line mono">
                      <span>{project.tag}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                </button>
              </motion.article>
            ))}

            {filter === "All" && (
              <motion.article
                key="ig-cta-card"
                layout
                className="work-card"
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                viewport={{ once: false, amount: "some" }}
                transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-ig-card"
                  onMouseEnter={() => sfx.playHover()}
                  onClick={() => sfx.playClick()}
                >
                  <InstagramIcon size={34} />
                  <span className="mono" style={{ color: "var(--text-2)" }}>
                    {PROFILE.handle}
                  </span>
                  <h3>More Reels &amp; CapCut Tips</h3>
                  <p>Daily transitions, breakdowns, and fresh edits posted straight to Instagram.</p>
                  <span
                    className="mono"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      color: "var(--text)",
                      borderBottom: "1px solid var(--signal)",
                      paddingBottom: 4,
                      marginTop: 6,
                    }}
                  >
                    Open Instagram <ArrowUpRight size={13} />
                  </span>
                </a>
              </motion.article>
            )}
          </AnimatePresence>
        </motion.div>
      </ScrollBand>
    </section>
  );
}
