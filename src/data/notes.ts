import type { Localized } from "@/i18n/types";

export type Note = {
  date: Localized;
  category: Localized;
  title: Localized;
  excerpt: Localized;
  image: string;
  href?: string;
};

export const notes: Note[] = [
  {
    date: { id: "22 Nov 2026", en: "Nov 22, 2026" },
    category: { id: "Arsitektur & Desain Sistem", en: "Architecture & System Design" },
    title: {
      id: "Merancang Arsitektur Sistem Enterprise yang Modular",
      en: "Designing a Modular Enterprise System Architecture",
    },
    excerpt: {
      id: "Catatan tentang pendekatan arsitektur, pemilihan teknologi, dan praktik terbaik dalam membangun sistem enterprise yang skalabel dan mudah dipelihara.",
      en: "Notes on architectural approach, technology choices, and best practices for building scalable, maintainable enterprise systems.",
    },
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
  },
];
