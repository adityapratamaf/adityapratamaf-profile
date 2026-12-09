// Semua konten portofolio ada di file ini.
// Ganti nilai bertanda TODO dengan data asli Anda.

export const profile = {
  name: "Aditya Febriono",
  role: "Software Engineer & Solution Architect",
  location: "Indonesia", // TODO: kota Anda
  headline: {
    first: "Building Digital Solutions",
    second: "That Make an Impact.",
  },
  intro:
    "I design and build reliable, scalable software — from system architecture to production-ready code — helping teams turn complex problems into simple, valuable products.",
  available: true, // tampilkan badge "Open to opportunities"
  resumeUrl: "", // TODO: mis. "/cv.pdf" (taruh file di folder public/)
  email: "you@example.com", // TODO
  socials: {
    github: "https://github.com/", // TODO
    linkedin: "https://www.linkedin.com/in/", // TODO
  },
  year: 2026,
};

export const about = {
  paragraphs: [
    "I'm a software engineer who enjoys working across the whole stack and thinking about how systems fit together. My focus is on clean architecture, maintainable code, and solutions that hold up as products and teams grow.",
    "As a solution architect, I bridge business needs and technical decisions — choosing the right tools, designing integrations, and guiding teams from idea to deployment.",
  ],
  stats: [
    { value: "5+", label: "Years experience" }, // TODO
    { value: "20+", label: "Projects delivered" }, // TODO
    { value: "10+", label: "Technologies" }, // TODO
  ],
};

export type SkillGroup = {
  title: string;
  icon: "code" | "server" | "cloud" | "workflow";
  items: string[];
};

// TODO: sesuaikan dengan stack Anda
export const skills: SkillGroup[] = [
  {
    title: "Frontend",
    icon: "code",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: "server",
    items: ["Node.js", "REST & GraphQL", "PostgreSQL", "Redis"],
  },
  {
    title: "Cloud & DevOps",
    icon: "cloud",
    items: ["Docker", "CI/CD", "AWS / GCP", "Linux"],
  },
  {
    title: "Architecture",
    icon: "workflow",
    items: ["System Design", "Microservices", "Event-driven", "API Design"],
  },
];

export type Experience = {
  period: string;
  role: string;
  company: string;
  description: string;
  tech: string[];
};

// TODO: ganti dengan riwayat kerja asli
export const experiences: Experience[] = [
  {
    period: "2023 — Present",
    role: "Solution Architect",
    company: "Company Name",
    description:
      "Lead the technical design of core platforms, define architecture standards, and work with stakeholders to translate business goals into scalable solutions.",
    tech: ["System Design", "Cloud", "Microservices"],
  },
  {
    period: "2020 — 2023",
    role: "Software Engineer",
    company: "Company Name",
    description:
      "Built and maintained web applications and APIs end to end, improved performance and reliability, and mentored junior engineers.",
    tech: ["TypeScript", "Node.js", "PostgreSQL"],
  },
];

export type Project = {
  title: string;
  description: string;
  tech: string[];
  link?: string;
  repo?: string;
};

// TODO: ganti dengan proyek asli
export const projects: Project[] = [
  {
    title: "Project One",
    description:
      "Short description of the problem, what you built, and the result it delivered.",
    tech: ["Next.js", "PostgreSQL", "Docker"],
    link: "",
    repo: "",
  },
  {
    title: "Project Two",
    description:
      "Short description of the problem, what you built, and the result it delivered.",
    tech: ["Node.js", "Redis", "AWS"],
    link: "",
    repo: "",
  },
  {
    title: "Project Three",
    description:
      "Short description of the problem, what you built, and the result it delivered.",
    tech: ["React", "GraphQL", "Tailwind CSS"],
    link: "",
    repo: "",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];
