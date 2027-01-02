import { useRef } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, MessageCircle } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { PROFILE } from "../data/portfolio";
import { sfx } from "../lib/sound";
import { ScrollBand } from "./ScrollMotion";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

interface ContactFooterProps {
  copied: boolean;
  onCopyEmail: () => void;
}

export function ContactFooter({ copied, onCopyEmail }: ContactFooterProps) {
  const footRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footRef,
    offset: ["start end", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });
  const markX = useTransform(smooth, [0, 1], ["-6%", "6%"]);
  const markOpacity = useTransform(smooth, [0.1, 0.9], [0.25, 1]);

  return (
    <footer ref={footRef} className="section-rule contact-section" id="contact">
      <ScrollBand className="container" yOffset={40}>
        <div>
          <span className="section-kicker mono">Start a project</span>
          <h2 className="contact-heading">
            Let&apos;s cut something <span className="serif-it">unforgettable.</span>
          </h2>
          <p className="contact-sub">
            Reels, product spots, collaborations, or CapCut questions — reach out directly and
            I&apos;ll get back quickly.
          </p>

          <div className="contact-cta">
            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              id="contactInstagram"
              className="btn btn-primary btn-lg"
              onMouseEnter={() => sfx.playHover()}
              onClick={() => sfx.playClick()}
            >
              <InstagramIcon size={16} /> DM on Instagram <ArrowUpRight size={15} />
            </a>

            <a
              href={PROFILE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              id="contactWhatsapp"
              className="btn btn-ghost btn-lg"
              onMouseEnter={() => sfx.playHover()}
              onClick={() => sfx.playClick()}
            >
              <MessageCircle size={16} /> WhatsApp
            </a>

            <button
              type="button"
              id="copyEmailBtn"
              className="btn btn-ghost btn-lg"
              onMouseEnter={() => sfx.playHover()}
              onClick={onCopyEmail}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Email Copied" : PROFILE.email}
            </button>
          </div>
        </div>

        <div className="footer-bar mono">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.handle}
          </span>
          <span>Studio Edition · Built for Motion</span>
          <a
            href="#top"
            style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--text)" }}
            onMouseEnter={() => sfx.playHover()}
            onClick={() => sfx.playClick()}
          >
            Back to top <ArrowUp size={13} />
          </a>
        </div>

        <motion.div
          className="footer-wordmark"
          style={{ x: markX, opacity: markOpacity, willChange: "transform, opacity" }}
          aria-hidden="true"
        >
          {PROFILE.name}
        </motion.div>
      </ScrollBand>
    </footer>
  );
}
