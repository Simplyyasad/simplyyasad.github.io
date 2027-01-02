import { ArrowUp, ArrowUpRight, Check, Copy, MessageCircle } from "lucide-react";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}
import { motion } from "framer-motion";
import { PROFILE } from "../data/portfolio";
import { sfx } from "../lib/sound";

interface ContactFooterProps {
  copied: boolean;
  onCopyEmail: () => void;
}

export function ContactFooter({ copied, onCopyEmail }: ContactFooterProps) {
  return (
    <footer className="section-rule contact-section" id="contact">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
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
              data-cursor="OPEN"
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
              data-cursor="OPEN"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>

            <button
              type="button"
              id="copyEmailBtn"
              className="btn btn-ghost btn-lg"
              onMouseEnter={() => sfx.playHover()}
              onClick={onCopyEmail}
              data-cursor="COPY"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Email Copied" : PROFILE.email}
            </button>
          </div>
        </motion.div>

        <div className="footer-bar mono">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.handle}
          </span>
          <span>Obsidian Edition · Built for Motion</span>
          <a
            href="#top"
            style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--text)" }}
            onMouseEnter={() => sfx.playHover()}
            onClick={() => sfx.playClick()}
            data-cursor="TOP"
          >
            Back to top <ArrowUp size={13} />
          </a>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          {PROFILE.name}
        </div>
      </div>
    </footer>
  );
}
