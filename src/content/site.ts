// Every word on the site lives here, so copy changes never touch layout code.
// Rules: no em dashes, no made-up numbers, "Boston Consulting Group (BCG Platinion)" in full.

export const person = {
  name: "Hande Naz Kavas",
  email: "hande_naz.kavas@tufts.edu",
  site: "handenazkavas.com",
  github: "https://github.com/hande-nk",
  medium: "https://medium.com/@handenazkavas",
  linkedin: "", // add the LinkedIn URL here and the link appears everywhere
  pexels: "", // add the Pexels profile URL here
  resumePdf: "/resume.pdf", // drop the PDF into /public with this name
  lede: "I study computer science at Tufts, lead a 15-person engineering team at JumboCode, and spent last summer as a technology consulting intern at Boston Consulting Group (BCG Platinion).",
};

export const nav = [
  { href: "/#work", label: "Work", id: "work" },
  { href: "/#projects", label: "Projects", id: "projects" },
  { href: "/#writing", label: "Writing", id: "writing" },
  { href: "/#photos", label: "Photos", id: "photos" },
  { href: "/cv", label: "CV", id: "cv" },
  { href: "/arts", label: "Arts", id: "arts" },
];

export type Tile = { src: string; bg: "light" | "dark" | "ink" | "full"; w?: number };

export const work = [
  {
    org: "Boston Consulting Group (BCG Platinion)",
    role: "Technology Consulting Intern",
    when: ["Summer 2026", "Istanbul"],
    tile: { src: "/logos/bcg.svg", bg: "light", w: 40 } as Tile,
    body: [
      "Worked with the Istanbul technology consulting team on AI automation and transformation systems. Led Quality Assurance.",
    ],
  },
  {
    org: "JumboCode",
    role: "Tech Lead",
    when: ["June 2026 to now", "Tufts University"],
    tile: { src: "/logos/jumbocode.svg", bg: "dark", w: 40 } as Tile,
    body: [
      "Lead a 15-person team of student engineers building free software for a nonprofit. One of five Tech Leads, and the only rising sophomore picked for the role.",
      "Built full-stack features for Boston's Higher Ground, a platform where staff see student and housing data and generate reports.",
    ],
    stack: "Next.js, TypeScript, React, Tailwind, Drizzle ORM",
  },
  {
    org: "Tufts University",
    role: "B.S. Computer Science",
    when: ["2025 to 2029", "Medford, MA"],
    tile: { src: "/logos/tufts.svg", bg: "light", w: 46 } as Tile,
    body: ["School of Engineering, class of 2029. GPA 3.90 and Dean's List every semester."],
  },
  {
    org: "The Tufts Daily",
    role: "Science Writer",
    when: ["2025 to now", "Tufts University"],
    tile: { src: "/logos/tuftsdaily-icon.svg", bg: "full" } as Tile,
    body: ["Report on brain research, AI and phsics work coming out of Tufts labs."],
  },
];

export const tks = {
  title: "Student researcher, 2022 to 2024",
  body: "Built consulting cases for the Mastercard Foundation and CIBC. The Ghana case won a letter of intent from Agricwealth-Ghana.",
  links: [
    { label: "Ghana jobs deck", href: "/c1.pdf" },
    { label: "CIBC Gen Z deck", href: "https://bit.ly/47aCMyk" },
  ],
};

export const campus = [
  { name: "Women in Computer Science", role: ", Event Coordinator on the E-Board", where: "Tufts" },
  { name: "Tufts Students of Turkey", role: ", Treasurer", where: "Tufts" },
  { name: "Technovation", role: ", mentor to 70+ girls in coding workshops", where: "2022 to 2025" },
  { name: "TUBITAK Istanbul Science Olympiad", role: ", two-time finalist", where: "High school" },
];

export const offTheClock =
  "Off the clock I swim, sail with my father every other summer, practise piano with Chopin as the goal, and play tennis.";

export const plate = {
  status: "In progress, 2026",
  line: "A social health app for Tufts students. Snap your plate and Plate matches it to that day's menu at Carm, Dewick or Hodgdon, logs the dishes and servings, and remembers how you rated lunch.",
  why: "It is built to help you feel better on a hard week, not to count calories.",
};

export const blink = {
  status: "2023 to 2024, shipped",
  line: "Communication for people who cannot speak. Blinks become Morse code and Morse code becomes speech, read from a consumer headband in Python. A team in France asked to use it.",
  how: "A short blink is a dot, a long blink is a dash, and a pause ends the letter. The decoder on the Arts page works with your space bar.",
  writeup: "https://bit.ly/bciproject",
};

export const adversarial = {
  status: "Research paper",
  line: "How YOLO and Faster R-CNN, two object detectors used in self-driving cars, break when an image is changed in ways a person would never notice.",
  paper: "/research.pdf",
  article: "https://medium.com/gitconnected/fooling-autonomous-cars-via-white-box-attacks-2774174c478e",
};

export const dailyClips = [
  {
    title: "NextBrain: An AI-powered brain atlas",
    date: "Dec 2025",
    href: "https://www.tuftsdaily.com/article/2025/12/nextbrain-an-ai-powered-brain-atlas",
  },
  {
    title: "Accessible, low-cost biomedical innovations at Tufts' research lab",
    date: "Oct 2025",
    href: "https://www.tuftsdaily.com/article/2025/10/accessible-low-cost-biomedical-innovations-at-tufts-research-lab",
  },
  {
    title: "Keeping inner thoughts 'private'",
    date: "Sept 2025",
    href: "https://www.tuftsdaily.com/article/2025/09/keeping-inner-thoughts-private",
  },
];

export const mediumPosts = [
  { title: "Fooling Autonomous Cars Via White Box Attacks", href: "https://medium.com/gitconnected/fooling-autonomous-cars-via-white-box-attacks-2774174c478e" },
  { title: "How I Used Vector Math and Trigonometry to Plan a Transatlantic Sailing Trip", href: "https://medium.com/@handenazkavas/how-i-used-vector-math-and-trigonometry-to-plan-a-real-life-transatlantic-sailing-trip-a3892f48c495" },
  { title: "Figure 3.0: Would you like a 'Robot Maid'?", href: "https://medium.com/@handenazkavas/figure-3-0-would-you-like-a-robot-maid-1a338b07d066" },
  { title: "Adversarial Attacks and CNN Manipulations", href: "https://medium.com/@handenazkavas/understanding-the-vulnerabilities-of-ai-systems-661ae7e43a13" },
  { title: "Breaking with the Past: How Knowledge Benefits from Letting Go", href: "https://medium.com/@handenazkavas/breaking-with-the-past-how-knowledge-benefits-from-letting-go-801667dc0930" },
  { title: "What is Optogenetics?", href: "https://medium.com/merging-synapses/what-is-optogenetics-c7f7ae296494" },
];

export type Photo = { src: string; alt: string; cap: string; href: string; w: number; h: number };

export const photos: Photo[] = [
  { src: "/photos/ferry.webp", alt: "An Istanbul ferry deck looking out at the city", cap: "Istanbul ferry", href: "https://www.pexels.com/photo/ship-15659342/", w: 731, h: 1100 },
  { src: "/photos/lisbon.webp", alt: "A sailboat under a red suspension bridge", cap: "Sailboat, Lisbon", href: "https://www.pexels.com/photo/sailboat-and-bridge-behind-16938375/", w: 731, h: 1100 },
  { src: "/photos/coban.webp", alt: "A shepherd walking with his flock on a road", cap: "Çoban", href: "https://www.pexels.com/photo/shepherd-and-sheep-15034750/", w: 1100, h: 825 },
  { src: "/photos/ortakoy.webp", alt: "Ortaköy Mosque under a grey sky", cap: "Ortaköy, Istanbul", href: "https://www.pexels.com/photo/istanbul-12593658/", w: 918, h: 1100 },
  { src: "/photos/records.webp", alt: "Boxes of vinyl records in a shop", cap: "Vintage record shop", href: "https://www.pexels.com/photo/vinyl-records-in-box-16232354/", w: 731, h: 1100 },
  { src: "/photos/island.webp", alt: "Ruins and trees on an island shore", cap: "An island off the Turkish coast", href: "https://www.pexels.com/photo/photograph-of-a-tree-near-rocks-12602781/", w: 1100, h: 731 },
  { src: "/photos/tree.webp", alt: "A lone olive tree against a blue sky", cap: "Lonely tree", href: "https://www.pexels.com/photo/like-an-island-12626508/", w: 731, h: 1100 },
];

export const photoCount = "280K";

export const ending = "You stayed for the credits, so say hello.";

export const cv = {
  education: [
    {
      name: "Tufts University",
      when: "Medford, MA, 2025 to 2029",
      tile: { src: "/logos/tufts.svg", bg: "light", w: 36 } as Tile,
      body: "B.S. Computer Science, School of Engineering. GPA 3.90, Dean's List every semester.",
    },
    {
      name: "Üsküdar American Academy",
      when: "Istanbul, 2020 to 2025",
      tile: null,
      body: "International Baccalaureate Diploma: Math AA HL, Physics HL, Computer Science HL.",
    },
  ],
  experience: [
    {
      org: "JumboCode",
      role: "Tech Lead",
      when: "Tufts, June 2026 to now",
      tile: { src: "/logos/jumbocode.svg", bg: "dark", w: 30 } as Tile,
      points: [
        "Lead a 15-person team of student engineers building free software for a nonprofit partner.",
        "Picked as one of five Tech Leads, and the only rising sophomore to hold the role.",
        "Built full-stack features for Boston's Higher Ground: a platform that lets staff see student and housing data and generate reports.",
      ],
    },
    {
      org: "Boston Consulting Group (BCG Platinion)",
      role: "Technology Consulting Intern",
      when: "Summer 2026",
      tile: { src: "/logos/bcg.svg", bg: "light", w: 32 } as Tile,
      points: [
        "Worked on AI automation and transformation systems with the Istanbul technology consulting team.",
        "• Supported an enterprise AI transformation and agentic AI proof of concept for a large automotive OEM",
        "• Led quality assurance across client-facing deliverables and solution design; validating process flows",
        " agent logic, and edge-case handling for accuracy and consistency before release",
        "• Mapped end-to-end as-is processes, identifying decision points, manual handoffs,",
        " and automation opportunities",
        "• Contributed to PoC scoping, data requirements, and success-criteria definition",
        "• Prepared and supported client workshops, consolidating outcomes into decisions and action items",
      ],
    },
    {
      org: "The Tufts Daily",
      role: "Science Writer",
      when: "Tufts, 2025 to now",
      tile: { src: "/logos/tuftsdaily-icon.svg", bg: "full" } as Tile,
      text: "Articles on brain research, AI and biomedical work at Tufts.",
    },
  ],
  earlier: [
    {
      org: "The Knowledge Society",
      text: ", Student Researcher, 2022 to 2024. Consulting cases for the Mastercard Foundation and CIBC; 60+ stakeholder interviews; a letter of intent from Agricwealth-Ghana.",
    },
    { org: "Exportal", text: ", Intern, summer 2023. Collected and labeled data to train supervised AI models." },
  ],
  projects: [
    { name: "Plate", text: ", in progress. A social health app for Tufts dining: snap a plate and it matches that day's menu at Carm, Dewick or Hodgdon to log dishes and servings." },
    { name: "Blink-to-speech", text: ", 2023 to 2024. A Python pipeline that turns blinks into Morse code and speaks the words, for people who cannot speak." },
    { name: "Adversarial attacks on self-driving perception", text: ", research. An empirical study of how YOLO and Faster R-CNN break under adversarial attacks." },
  ],
  leadership: [
    "Event Coordinator, Women in Computer Science E-Board (previously Underclassmen Rep).",
    "Treasurer, Tufts Students of Turkey.",
    "Researcher, Tufts HCI Lab.",
    "Mentor, Technovation: mentored 70+ girls through NGO-run coding workshops, 2022 to 2025.",
    "Taught coding to middle schoolers from low-income families every year of high school.",
    "Two-time National Computer Olympiad finalist.",
  ],
  languages: "Turkish, English, Spanish (A2 DELE)",
  tech: "Python, TypeScript, JavaScript, React, Next.js, Node, Express, MongoDB, Tailwind, Drizzle ORM, Swift",
};

/** The nine hidden people. Each id is placed exactly once somewhere on the site. */
export const HIDDEN_IDS = ["strip", "daily", "tks", "plate", "photos", "cv", "case", "arts", "lost"] as const;
export type HiddenId = (typeof HIDDEN_IDS)[number];
