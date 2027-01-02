import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import type { ThemeId } from "./AmbientCanvas";
import { sfx } from "../lib/sound";

interface HeaderProps {
  theme: ThemeId;
  onThemeChange: (next: ThemeId) => void;
  soundOn: boolean;
  onToggleSound: () => void;
}

const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "Color", href: "#grade" },
  { label: "Tips", href: "#tips" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const THEMES: { id: ThemeId; label: string; color: string }[] = [
  { id: "light", label: "Light", color: "#f1f0ec" },
  { id: "obsidian", label: "Obsidian", color: "#050506" },
  { id: "gold", label: "Gold", color: "#d4b483" },
];

export function Header({ theme, onThemeChange, soundOn, onToggleSound }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#work");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const ids = ["work", "grade", "tips", "services", "contact"];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(`#${en.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("locked", menuOpen);
    return () => document.body.classList.remove("locked");
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header${scrolled || menuOpen ? " scrolled" : ""}`}>
        <div className="container header-inner">
          <a
            href="#top"
            className="brand"
            onMouseEnter={() => sfx.playHover()}
            onClick={() => {
              sfx.playClick();
              setMenuOpen(false);
            }}
            data-cursor="TOP"
          >
            <svg className="brand-mark" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <circle cx="18" cy="18" r="15.5" stroke="currentColor" strokeWidth="1.4" opacity="0.9" />
              <circle cx="18" cy="18" r="6" stroke="currentColor" strokeWidth="1.1" opacity="0.5" />
              <circle cx="18" cy="18" r="2.6" fill="var(--signal)" />
              <path d="M18 2.5v9M31.4 10.2l-7.8 4.5M31.4 25.8l-7.8-4.5M18 33.5v-9M4.6 25.8l7.8-4.5M4.6 10.2l7.8 4.5" stroke="currentColor" strokeWidth="1" opacity="0.35" />
            </svg>
            <span>{PROFILE.name}</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={active === item.href ? "active" : ""}
                    onMouseEnter={() => sfx.playHover()}
                    onClick={() => sfx.playClick()}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-controls">
            <div className="theme-pills" role="group" aria-label="Theme switcher">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  id={`theme-${t.id}`}
                  className={`theme-dot-btn${theme === t.id ? " active" : ""}`}
                  title={`${t.label} theme`}
                  aria-label={`Switch to ${t.label} theme`}
                  aria-pressed={theme === t.id}
                  onMouseEnter={() => sfx.playHover()}
                  onClick={() => onThemeChange(t.id)}
                  data-cursor="THEME"
                >
                  <span className="swatch" style={{ background: t.color }} />
                </button>
              ))}
            </div>

            <button
              type="button"
              id="soundToggle"
              className={`ctrl-btn${soundOn ? " is-on" : ""}`}
              aria-label={soundOn ? "Mute sound effects" : "Enable sound effects"}
              aria-pressed={soundOn}
              onClick={onToggleSound}
              data-cursor="SOUND"
            >
              <span className="eq-bars" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>{soundOn ? "SFX" : "MUTE"}</span>
            </button>

            <button
              type="button"
              id="mobileMenuBtn"
              className="burger-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => {
                sfx.playClick();
                setMenuOpen((v) => !v);
              }}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="mobile-drawer-nav">
              {NAV_ITEMS.map((item, i) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => {
                      sfx.playClick();
                      setMenuOpen(false);
                    }}
                  >
                    <span>{item.label}</span>
                    <span className="mono" style={{ color: "var(--muted)" }}>
                      0{i + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mobile-drawer-foot">
              <div>
                <div className="mono" style={{ color: "var(--muted)", marginBottom: 10 }}>
                  Theme
                </div>
                <div className="mobile-theme-row">
                  {THEMES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`ctrl-btn${theme === t.id ? " is-on" : ""}`}
                      onClick={() => {
                        onThemeChange(t.id);
                      }}
                    >
                      <span
                        style={{
                          width: 9,
                          height: 9,
                          borderRadius: "50%",
                          background: t.color,
                          border: "1px solid var(--line-strong)",
                        }}
                      />
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                onClick={() => sfx.playClick()}
              >
                Let&apos;s Talk on Instagram
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
