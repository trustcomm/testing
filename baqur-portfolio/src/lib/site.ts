// Everything a visitor reads lives here. Edit copy in this file, not in components.

/** Contact address used by every "Email" link on the site. */
export const EMAIL = "hello@baqur.in"; // TODO(baqur): confirm this inbox exists before deploying.

export const SITE = {
  name: "Mohammed Baqur",
  domain: "baqur.in",
  role: "Product engineer · Films made in code",
  location: "India",
  timeZone: "Asia/Kolkata",
};

export type Project = {
  id: string;
  index: string;
  title: string;
  kind: string;
  summary: string;
  stack: string[];
  link?: { label: string; href: string };
  video: string;
  poster: string;
  orientation: "landscape" | "portrait";
  accent: string;
};

export const PROJECTS: Project[] = [
  {
    id: "trustcomm",
    index: "01",
    title: "trustcomm",
    kind: "Product + launch film",
    summary:
      "A QR code for the shop counter. Customers rate their visit in their own language, then post on Google or message the owner privately. I built the product, then its 47-second launch film.",
    stack: ["Web app", "HyperFrames", "GSAP", "Sound design"],
    link: { label: "trustcomm.app", href: "https://trustcomm.app" },
    video: "/media/trustcomm.mp4",
    poster: "/media/trustcomm.jpg",
    orientation: "landscape",
    accent: "#3d7bff",
  },
  {
    id: "godevlevel",
    index: "02",
    title: "GoDevLevel",
    kind: "Launch films, made in code",
    summary:
      "Launch films for businesses that launch every month: phone shops, real-estate projects, D2C drops. Two colours, kinetic type cut on the beat, in English and Hinglish.",
    stack: ["Film engine", "GSAP", "Headless Chrome", "ffmpeg"],
    link: { label: "godevlevel.in", href: "https://godevlevel.in" },
    video: "/media/godevlevel.mp4",
    poster: "/media/godevlevel.jpg",
    orientation: "portrait",
    accent: "#fd4b25",
  },
  {
    id: "baqur-ai",
    index: "03",
    title: "@baqur.ai",
    kind: "AI explained in Hinglish",
    summary:
      "Reels that explain AI news in under a minute, hosted by Gyaani, an AI character with an AI voice and labelled as AI. Scripted, voiced and animated end to end in code.",
    stack: ["HyperFrames", "ElevenLabs", "GSAP", "Audio mix"],
    link: { label: "Instagram", href: "https://www.instagram.com/baqur.ai/" },
    video: "/media/baqur-ai.mp4",
    poster: "/media/baqur-ai.jpg",
    orientation: "portrait",
    accent: "#3fd9ff",
  },
  {
    id: "story-studio",
    index: "04",
    title: "Story Studio",
    kind: "A video factory for Hindi business stories",
    summary:
      "A Remotion brand system: design tokens, a scene library and a pipeline that turns a script and a voice track into an edited episode, with every cue landing on the word it belongs to.",
    stack: ["Remotion", "React", "TypeScript", "Word timings"],
    video: "/media/story-studio.mp4",
    poster: "/media/story-studio.jpg",
    orientation: "landscape",
    accent: "#ff8a1f",
  },
  {
    id: "title-cards",
    index: "05",
    title: "Title Cards",
    kind: "Deterministic motion",
    summary:
      "Every frame is drawn by a single function of time, rendered with Canvas2D in headless Chrome and encoded with ffmpeg. Same input, same pixels, every render.",
    stack: ["Canvas2D", "Playwright", "ffmpeg"],
    video: "/media/title-cards.mp4",
    poster: "/media/title-cards.jpg",
    orientation: "landscape",
    accent: "#c6f432",
  },
];

export const PROCESS = [
  {
    step: "01",
    title: "Script",
    body: "A beat sheet timed to the voice: what is said, what is shown, and the exact word where each change lands.",
    code: `beat("hook", { at: 0.78, on: "band" })`,
  },
  {
    step: "02",
    title: "Voice",
    body: "The voiceover is recorded or generated first. Its word timings become the clock that every scene follows.",
    code: `cues = resolveCues(words, script)`,
  },
  {
    step: "03",
    title: "Code",
    body: "Each scene is a component with motion written in GSAP, HyperFrames or Remotion. Change a price and the film updates.",
    code: `film.launch({ brand: "yours" })`,
  },
  {
    step: "04",
    title: "Render",
    body: "Headless Chrome draws every frame and ffmpeg encodes it, with music and effects mixed to broadcast loudness.",
    code: `render --fps 30 --mix -15LUFS`,
  },
];

export const TOOLS = [
  "Next.js",
  "React",
  "TypeScript",
  "Node",
  "GSAP",
  "HyperFrames",
  "Remotion",
  "Canvas2D",
  "WebGL",
  "Playwright",
  "ffmpeg",
  "ElevenLabs",
  "Python",
];
