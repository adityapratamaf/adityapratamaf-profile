import type { Localized } from "@/i18n/types";

export type CareerItem = {
  role: string;
  company: string;
  period: Localized;
  client: string;
  description: Localized;
  /** true = posisi saat ini (titik timeline terisi). */
  current?: boolean;
};

export const career: CareerItem[] = [
  {
    role: "Software Engineer",
    company: "Sigma Cipta Utama",
    period: { id: "Apr 2026 – Okt 2026", en: "Apr 2026 – Oct 2026" },
    client: "Digital Hub (Pertamina Digital Hub)",
    description: {
      id: "Mengembangkan solusi digital dan integrasi data untuk kebutuhan operasional dan analitik di lingkungan Pertamina.",
      en: "Building digital solutions and data integrations for operational and analytics needs across Pertamina.",
    },
    current: true,
  },
  {
    role: "Software Engineer",
    company: "Sigma Cipta Utama",
    period: { id: "Des 2025 – Sep 2026", en: "Dec 2025 – Sep 2026" },
    client: "HCML (Husky-CNOOC Madura Limited)",
    description: {
      id: "Pengembangan dan pemeliharaan aplikasi operasional sesuai kebutuhan bisnis di proyek HCML.",
      en: "Developing and maintaining operational applications to meet business needs on the HCML project.",
    },
  },
  {
    role: "Software Developer",
    company: "Sigma Cipta Utama",
    period: { id: "2024 – 2025", en: "2024 – 2025" },
    client: "Inameta",
    description: {
      id: "Pengembangan aplikasi web, integrasi API, dan dukungan implementasi sistem enterprise.",
      en: "Web application development, API integration, and enterprise system implementation support.",
    },
  },
];
