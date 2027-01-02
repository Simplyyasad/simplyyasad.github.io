import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Lenis from "lenis";
import { AmbientCanvas, type ThemeId } from "./components/AmbientCanvas";
import { CustomCursor } from "./components/CustomCursor";
import { Preloader } from "./components/Preloader";
import { Header } from "./components/Header";
import { TimelineScrub } from "./components/TimelineScrub";
import { Hero } from "./components/Hero";
import { GradeCompare } from "./components/GradeCompare";
import { WorkSection } from "./components/WorkSection";
import { TipsSection } from "./components/TipsSection";
import { ServicesAbout } from "./components/ServicesAbout";
import { ContactFooter } from "./components/ContactFooter";
import { VideoModal } from "./components/VideoModal";
import { PROFILE, PROJECTS, type ProjectItem } from "./data/portfolio";
import { sfx } from "./lib/sound";

const THEME_STORAGE_KEY = "asad-theme-v2";

export function App() {
  const [theme, setTheme] = useState<ThemeId>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
      if (saved === "light" || saved === "obsidian" || saved === "gold") return saved;
    } catch {
      // ignore storage errors
    }
    return "light";
  });

  const [preloaderOpen, setPreloaderOpen] = useState(true);
  const [soundOn, setSoundOn] = useState(false);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [copied, setCopied] = useState(false);

  // Apply theme attribute & persist choice
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "light" ? "#f1f0ec" : "#050506");
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Smooth inertial scrolling via Lenis (lightweight & respects reduced motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  // Ensure AudioContext unlocks cleanly on first user gesture if sound is enabled
  useEffect(() => {
    const unlock = () => {
      if (sfx.isEnabled()) sfx.unlock();
    };
    window.addEventListener("pointerdown", unlock, { passive: true });
    return () => window.removeEventListener("pointerdown", unlock);
  }, []);

  const handleEnter = useCallback((withSound: boolean) => {
    sfx.setEnabled(withSound);
    setSoundOn(withSound);
    if (withSound) sfx.playEnter();
    setPreloaderOpen(false);
  }, []);

  const handleToggleSound = useCallback(() => {
    const next = sfx.toggle();
    setSoundOn(next);
  }, []);

  const handleThemeChange = useCallback((next: ThemeId) => {
    setTheme(next);
    sfx.playChime();
  }, []);

  const handleStepProject = useCallback(
    (dir: -1 | 1) => {
      if (!selected) return;
      const idx = PROJECTS.findIndex((p) => p.id === selected.id);
      const nextIdx = (idx + dir + PROJECTS.length) % PROJECTS.length;
      setSelected(PROJECTS[nextIdx]);
    },
    [selected]
  );

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const input = document.createElement("textarea");
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    sfx.playCopy();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AmbientCanvas theme={theme} />
      <CustomCursor />
      <Preloader visible={preloaderOpen} onEnter={handleEnter} />

      <div className="app-shell">
        <Header
          theme={theme}
          onThemeChange={handleThemeChange}
          soundOn={soundOn}
          onToggleSound={handleToggleSound}
        />

        <main>
          <Hero ready={!preloaderOpen} onOpenProject={setSelected} />
          <GradeCompare />
          <WorkSection onOpenProject={setSelected} />
          <TipsSection />
          <ServicesAbout />
        </main>

        <ContactFooter copied={copied} onCopyEmail={handleCopyEmail} />
      </div>

      <TimelineScrub />
      <VideoModal
        project={selected}
        onClose={() => setSelected(null)}
        onStep={handleStepProject}
      />

      <AnimatePresence>
        {copied && (
          <motion.div
            className="toast"
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
          >
            Email copied to clipboard
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default App;
