import type { Localized } from "@/i18n/types";

/** Nama ikon; dipetakan ke ikon lucide di principles-section.tsx. */
export type FlowIcon =
  | "search"
  | "layers"
  | "code"
  | "flask"
  | "cloud"
  | "chart"
  | "refresh"
  | "target"
  | "users"
  | "zap";

export type WorkflowStep = {
  icon: FlowIcon;
  title: Localized;
  description: Localized;
};

export type WorkValue = {
  icon: FlowIcon;
  title: Localized;
  description: Localized;
};

/**
 * Alur kerja engineering. Nomor dihitung otomatis (01, 02, …).
 * Langkah terakhir otomatis disorot (kartu biru).
 */
export const workflowSteps: WorkflowStep[] = [
  {
    icon: "search",
    title: { id: "Discovery", en: "Discovery" },
    description: {
      id: "Memahami kebutuhan, tujuan bisnis, dan konteks pengguna.",
      en: "Understanding needs, business goals, and user context.",
    },
  },
  {
    icon: "layers",
    title: { id: "Solution Design", en: "Solution Design" },
    description: {
      id: "Merancang solusi, arsitektur, alur data, dan rencana implementasi.",
      en: "Designing the solution, architecture, data flow, and implementation plan.",
    },
  },
  {
    icon: "code",
    title: { id: "Development", en: "Development" },
    description: {
      id: "Mengembangkan aplikasi secara modular, terstruktur, dan terintegrasi.",
      en: "Building applications that are modular, structured, and integrated.",
    },
  },
  {
    icon: "flask",
    title: { id: "Testing & QA", en: "Testing & QA" },
    description: {
      id: "Memastikan kualitas, keamanan, dan kesesuaian solusi melalui pengujian menyeluruh.",
      en: "Ensuring quality, security, and fit through thorough testing.",
    },
  },
  {
    icon: "cloud",
    title: { id: "Deployment", en: "Deployment" },
    description: {
      id: "Merilis solusi ke lingkungan produksi secara aman, terukur, dan terkendali.",
      en: "Releasing to production safely, measurably, and in a controlled way.",
    },
  },
  {
    icon: "chart",
    title: { id: "Operasional & Monitoring", en: "Operations & Monitoring" },
    description: {
      id: "Menjalankan solusi, memantau performa, dan menjaga ketersediaan layanan.",
      en: "Running the solution, monitoring performance, and keeping services available.",
    },
  },
  {
    icon: "refresh",
    title: {
      id: "Evaluasi & Penyempurnaan Berkelanjutan",
      en: "Continuous Evaluation & Improvement",
    },
    description: {
      id: "Mengevaluasi hasil, mengelola umpan balik, dan melakukan perbaikan serta pengembangan berkelanjutan.",
      en: "Evaluating results, managing feedback, and driving continuous improvement and development.",
    },
  },
];

export const workflowLabels = {
  start: { id: "Start", en: "Start" } satisfies Localized,
  impact: { id: "Impact", en: "Impact" } satisfies Localized,
  loop: {
    id: "Siklus Peningkatan Berkelanjutan",
    en: "Continuous Improvement Cycle",
  } satisfies Localized,
};

export const workValues: WorkValue[] = [
  {
    icon: "target",
    title: { id: "Business-Oriented", en: "Business-Oriented" },
    description: {
      id: "Fokus pada solusi yang memberi nilai nyata bagi bisnis.",
      en: "Focused on solutions that deliver real business value.",
    },
  },
  {
    icon: "users",
    title: { id: "Collaborative", en: "Collaborative" },
    description: {
      id: "Melibatkan pengguna, tim, dan stakeholder terkait.",
      en: "Involving users, the team, and relevant stakeholders.",
    },
  },
  {
    icon: "zap",
    title: { id: "Adaptif", en: "Adaptive" },
    description: {
      id: "Fleksibel terhadap perubahan kebutuhan dan prioritas.",
      en: "Flexible to changing requirements and priorities.",
    },
  },
  {
    icon: "layers",
    title: { id: "Scalable", en: "Scalable" },
    description: {
      id: "Dirancang agar mudah dikembangkan dan beradaptasi dengan kebutuhan baru.",
      en: "Designed to be easy to extend and adapt to new needs.",
    },
  },
];
