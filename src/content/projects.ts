// The project list: used by /projects and by the three tiles on the first page.
// Rules: every number comes from a repo, a report or a paper.

export const FILTERS = ["All", "Hardware", "Software", "Machine learning"] as const;
export type Filter = (typeof FILTERS)[number];
export type Tag = Exclude<Filter, "All">;

export type Project = {
  id: "midi" | "plate" | "water" | "adversarial" | "blink";
  title: string;
  /** One line for the tile on the first page. */
  short: string;
  text: string;
  tags: Tag[];
  facts: [label: string, value: string][];
  /** The project's own page, when it has one. */
  href?: string;
  links: { label: string; href: string }[];
};

export const REPOS = {
  midi: "https://github.com/hande-nk/music-glove",
  plate: "https://github.com/hande-nk/plate",
};

export const projects: Project[] = [
  {
    id: "midi",
    title: "MIDI synthesizer and looper",
    short: "Sound and picture from one FPGA, in SystemVerilog",
    text: "A keyboard, a speaker and a monitor driven by SystemVerilog on one UPduino 3.1 FPGA. I built the looper, which records up to 179 seconds and plays it back on the speaker and the screen.",
    tags: ["Hardware"],
    facts: [
      ["Built with", "SystemVerilog, iCE40 FPGA"],
      ["Role", "Looper, in a team of four"],
      ["Status", "Finished, December 2026"],
      ["Course", "ES 4, Tufts University"],
    ],
    href: "/projects/midi",
    links: [{ label: "Code", href: REPOS.midi }],
  },
  {
    id: "plate",
    title: "Plate",
    short: "A food journal that learns what helps you",
    text: "A food journal that asks how a meal made you feel. It recognizes the dish from a photo on your phone and learns which food helps you focus or recover.",
    tags: ["Software", "Machine learning"],
    facts: [
      ["Built with", "Next.js, TypeScript, Supabase, CLIP"],
      ["Tests", "408, all passing"],
      ["Status", "In use on my own phone, still growing"],
    ],
    href: "/projects/plate",
    links: [{ label: "Code", href: REPOS.plate }],
  },
  {
    id: "water",
    title: "Water level sensor",
    short: "Five transistors, five LEDs and a cup",
    text: "Five probes in a cup, each switching a transistor and an LED as the water rises. It uses no microcontroller and no code.",
    tags: ["Hardware"],
    facts: [
      ["Built with", "BS170 MOSFETs, breadboard, 9 V supply"],
      ["Result", "All five levels lit in our tests"],
      ["Course", "EE 20, Tufts University, with a partner"],
    ],
    href: "/projects/water",
    links: [],
  },
  {
    id: "adversarial",
    title: "Adversarial perception",
    short: "How object detectors fail under attack",
    text: "I trained two object detectors on street images, then attacked them with noise a person would barely see. The more accurate model lost more confidence and began to miss objects.",
    tags: ["Machine learning"],
    facts: [
      ["Data", "384 street images, labeled in Roboflow"],
      ["Attack", "Fast Gradient Sign Method"],
      ["Finding", "Faster R-CNN mostly missed objects, YOLOv5 mostly saw extra ones"],
    ],
    links: [
      { label: "Paper, PDF", href: "/research.pdf" },
      { label: "Article", href: "https://medium.com/gitconnected/fooling-autonomous-cars-via-white-box-attacks-2774174c478e" },
    ],
  },
  {
    id: "blink",
    title: "Blink-to-speech",
    short: "Blinks become Morse code, then speech",
    text: "Communication for people who cannot speak. A consumer EEG headband picks up blinks, Python turns them into Morse code, and a voice reads the words aloud.",
    tags: ["Hardware", "Software"],
    facts: [
      ["Hardware", "Muse-2 headband over Bluetooth"],
      ["Software", "Python, Google Cloud Text-to-Speech"],
      ["Status", "Finished, 2023 to 2024"],
    ],
    links: [
      { label: "Write-up", href: "https://bit.ly/bciproject" },
      { label: "Try the decoder", href: "/arts#games" },
    ],
  },
];
