export type ProjectCategory = "Reels" | "Commercial" | "Motion" | "AI Ads";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  tag: string;
  aspectLabel: string;
  fit: "cover" | "frame";
  year: string;
  thumbnail: string;
  youtubeId: string;
  description: string;
  highlights: string[];
}

export interface EditingTip {
  index: string;
  title: string;
  category: string;
  duration: string;
  summary: string;
  breakdown: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export const PROFILE = {
  name: "ASAD",
  handle: "@asadxeditss",
  role: "Video Editor & CapCut Creator",
  location: "India",
  status: "Open for edits",
  email: "mohdasad926828@gmail.com",
  instagram: "https://www.instagram.com/asadxeditss/",
  whatsapp: "https://wa.me/qr/SCGE3V7B5RODE1",
  profileImage: "/images/profile.jpg",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "real-estate-reel",
    index: "01",
    title: "Real Estate Reel Edit",
    category: "Reels",
    tag: "Property Showcase",
    aspectLabel: "9:16 VERTICAL",
    fit: "cover",
    year: "2026",
    thumbnail: "/images/real-estate.jpg",
    youtubeId: "N5hOoyseQAw",
    description:
      "A smooth, high-retention property reel driven by sharp pacing, clean speed cuts, and kinetic caption hooks.",
    highlights: ["Hook-first pacing", "Clean transitions", "Retention captions"],
  },
  {
    id: "product-advertisement",
    index: "02",
    title: "Product Advertisement",
    category: "Commercial",
    tag: "Product Spot",
    aspectLabel: "16:9 COVER",
    fit: "frame",
    year: "2026",
    thumbnail: "/images/product-ad.jpg",
    youtubeId: "kQHGXQJj8tA",
    description:
      "A crisp, premium product spot designed to showcase packaging details with tight cuts and warm studio color.",
    highlights: ["Detail cuts", "Warm tonal grade", "Ad-ready structure"],
  },
  {
    id: "motion-graphics",
    index: "03",
    title: "Motion Graphics",
    category: "Motion",
    tag: "AI × Motion",
    aspectLabel: "16:9 COVER",
    fit: "frame",
    year: "2026",
    thumbnail: "/images/motion-graphics.jpg",
    youtubeId: "Awkq-Wqq5Is",
    description:
      "Dynamic animated typography, crisp UI overlays, and smooth visual explainers built to keep viewers locked in.",
    highlights: ["Kinetic typography", "UI animation", "Explainer rhythm"],
  },
  {
    id: "jewelry-commercial",
    index: "04",
    title: "Jewelry Commercial",
    category: "Commercial",
    tag: "Luxury Spot",
    aspectLabel: "16:9 COVER",
    fit: "frame",
    year: "2026",
    thumbnail: "/images/jewelry-ad.jpg",
    youtubeId: "4fDTQuMVh64",
    description:
      "An atmospheric luxury showcase focused on reflections, metallic texture, and slow, deliberate visual rhythm.",
    highlights: ["Luxury pacing", "Highlight balance", "Sound texture"],
  },
  {
    id: "ai-advertisement",
    index: "05",
    title: "AI Advertisement",
    category: "AI Ads",
    tag: "AI-Assisted Visuals",
    aspectLabel: "16:9 COVER",
    fit: "frame",
    year: "2026",
    thumbnail: "/images/ai-ad.jpg",
    youtubeId: "HLLyGZQDmIY",
    description:
      "A bold promotional concept blending AI-generated product imagery with commercial pacing and atmospheric polish.",
    highlights: ["Concept visuals", "Brand atmosphere", "Promo rhythm"],
  },
];

export const EDITING_TIPS: EditingTip[] = [
  {
    index: "01",
    title: "Hook Retention in the First 1.5s",
    category: "Pacing",
    duration: "TIP 01",
    summary: "Stop viewers from swiping before your edit even hits the main beat.",
    breakdown:
      "Cut every frame of dead air before frame 1, open mid-motion with a crisp whoosh or riser, and place your headline text where the eye already lands.",
  },
  {
    index: "02",
    title: "Smooth Speed Ramps in CapCut",
    category: "Motion",
    duration: "TIP 02",
    summary: "Custom curve graphs that feel fluid instead of jerky or robotic.",
    breakdown:
      "Pair 30/60fps footage with an ease-in/ease-out curve, align the fastest dip directly on a percussive SFX hit, and apply subtle motion blur only during the ramp peak.",
  },
  {
    index: "03",
    title: "Clean Sound Layering & Atmosphere",
    category: "Sound",
    duration: "TIP 03",
    summary: "Why edits feel twice as cinematic with the right 3 audio layers.",
    breakdown:
      "Stack subtle room tone or ambience low, punchy whooshes/impacts mid, and crisp voice/music ducks on top — audio sells cuts harder than any transition.",
  },
  {
    index: "04",
    title: "Readable Kinetic Captions",
    category: "Design",
    duration: "TIP 04",
    summary: "Make text look designed, not slapped on top of your video.",
    breakdown:
      "Stick to 1–2 fonts max, keep 2–4 words per beat, add a soft shadow instead of heavy borders, and highlight only the single keyword that carries emotion.",
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: "01",
    title: "Reels & Short-Form Editing",
    subtitle: "Retention-first edits for Instagram & YouTube Shorts",
    description:
      "Fast, intentional short-form edits built to hold attention from frame one — combining crisp pacing, readable captions, smooth speed ramps, and layered sound design.",
    deliverables: ["9:16 Vertical", "Hook Pacing", "Dynamic Captions", "SFX Design"],
  },
  {
    index: "02",
    title: "Product & Commercial Cuts",
    subtitle: "Clean promotional visuals for modern brands",
    description:
      "High-contrast spots crafted around light, texture, and crisp movement so your product looks unmistakably premium across feeds and ads.",
    deliverables: ["Ad Variations", "Detail Shots", "Rhythmic Cuts", "Color Finish"],
  },
  {
    index: "03",
    title: "Motion Graphics & Kinetic Type",
    subtitle: "Clean typography & dynamic visual callouts",
    description:
      "Animated headlines, explainer callouts, and UI-inspired overlays that make complex tips or product stories effortless to follow.",
    deliverables: ["Kinetic Type", "Overlays", "Transitions", "Visual Explainers"],
  },
  {
    index: "04",
    title: "Color Grading & Look Design",
    subtitle: "Cohesive tone, contrast & filmic texture",
    description:
      "Balanced exposure, controlled skin tones, and deliberate shadows that unify raw clips into one clean, recognizable aesthetic.",
    deliverables: ["Color Match", "Tone Curve", "Highlight Roll-off", "Grain Finish"],
  },
  {
    index: "05",
    title: "AI-Assisted Creative Ads",
    subtitle: "Concept visuals & modern promo experiments",
    description:
      "Blending AI visual workflows with human editing rhythm to test fresh campaign ideas quickly for creators and growing brands.",
    deliverables: ["Concept Boards", "AI Visuals", "Final Assembly", "Social Cutdowns"],
  },
];

export const PROCESS_STEPS = [
  {
    index: "01",
    label: "DISCOVER",
    detail: "We align on your goal, vibe, target viewer, and reference pacing.",
  },
  {
    index: "02",
    label: "ASSEMBLE",
    detail: "Cut the rough story spine, lock the hook, music beat, and structure.",
  },
  {
    index: "03",
    label: "POLISH",
    detail: "Dial in motion graphics, transitions, sound layers, and color grade.",
  },
  {
    index: "04",
    label: "DELIVER",
    detail: "Export razor-sharp, platform-ready cuts tuned for Instagram & Shorts.",
  },
];
