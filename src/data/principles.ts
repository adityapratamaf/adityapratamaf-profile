import type { Localized } from "@/i18n/types";

export type PrincipleIcon = "layers" | "target" | "database" | "code";

export type Principle = {
  icon: PrincipleIcon;
  title: Localized;
  description: Localized;
};

export const principles: Principle[] = [
  {
    icon: "layers",
    title: { id: "Architecture First", en: "Architecture First" },
    description: {
      id: "Merancang arsitektur yang tepat, modular, dan siap berkembang.",
      en: "Designing the right architecture: modular and ready to grow.",
    },
  },
  {
    icon: "target",
    title: { id: "Business-Driven Engineering", en: "Business-Driven Engineering" },
    description: {
      id: "Fokus pada solusi yang menjawab kebutuhan bisnis dan memberikan dampak nyata.",
      en: "Focusing on solutions that answer business needs and deliver real impact.",
    },
  },
  {
    icon: "database",
    title: { id: "Reliable Data & Integration", en: "Reliable Data & Integration" },
    description: {
      id: "Memastikan data akurat, terintegrasi, dan siap dimanfaatkan untuk analitik.",
      en: "Making sure data is accurate, integrated, and ready for analytics.",
    },
  },
  {
    icon: "code",
    title: { id: "Maintainable by Design", en: "Maintainable by Design" },
    description: {
      id: "Menjaga kualitas kode, mudah dikembangkan, dan berkelanjutan dalam jangka panjang.",
      en: "Keeping code quality high, easy to extend, and sustainable in the long run.",
    },
  },
];
