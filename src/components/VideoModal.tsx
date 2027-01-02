import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import type { ProjectItem } from "../data/portfolio";
import { sfx } from "../lib/sound";

interface VideoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStep: (dir: -1 | 1) => void;
}

export function VideoModal({ project, onClose, onStep }: VideoModalProps) {
  useEffect(() => {
    if (!project) return;
    document.body.classList.add("locked");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("locked");
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose, onStep]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalHeading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              sfx.playClick();
              onClose();
            }
          }}
        >
          <motion.div
            className="modal-shell"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              id="modalCloseBtn"
              className="modal-close-btn"
              aria-label="Close video modal"
              onClick={() => {
                sfx.playClick();
                onClose();
              }}
              data-cursor="CLOSE"
            >
              <X size={18} />
            </button>

            <div className="modal-player">
              <iframe
                key={project.youtubeId}
                src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?rel=0&modestbranding=1&playsinline=1`}
                title={project.title}
                allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>

            <div className="modal-info">
              <span className="mono" style={{ color: "#9a9aa4" }}>
                {project.index} · {project.tag} · {project.aspectLabel}
              </span>
              <h3 id="modalHeading">{project.title}</h3>
              <p>{project.description}</p>

              <div className="modal-tags">
                {project.highlights.map((h) => (
                  <span className="modal-tag" key={h}>
                    {h}
                  </span>
                ))}
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ color: "#f5f5f7", borderColor: "rgba(255,255,255,0.22)", minHeight: 44 }}
                  onClick={() => {
                    sfx.playClick();
                    onStep(-1);
                  }}
                >
                  <ChevronLeft size={15} /> Prev
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ color: "#f5f5f7", borderColor: "rgba(255,255,255,0.22)", minHeight: 44 }}
                  onClick={() => {
                    sfx.playClick();
                    onStep(1);
                  }}
                >
                  Next <ChevronRight size={15} />
                </button>
                <a
                  href={`https://youtube.com/shorts/${project.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ background: "#f5f5f7", color: "#050506", minHeight: 44 }}
                  onClick={() => sfx.playClick()}
                >
                  YouTube <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
