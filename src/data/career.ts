import type { Localized } from "@/i18n/types";

export type CareerItem = {
  role: string;
  company: string;
  period: Localized;
  client: string;
  description: Localized;
  keyWork: Localized[];
  /** true = posisi saat ini (badge periode biru + label "Current"). */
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
    keyWork: [
      { id: "Pengembangan & integrasi aplikasi", en: "Application development & integration" },
      { id: "Dukungan operasional & analitik", en: "Operational & analytics support" },
      { id: "POC: World Monitor", en: "POC: World Monitor" },
    ],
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
    keyWork: [
      { id: "Pengembangan & pemeliharaan aplikasi", en: "Application development & maintenance" },
      { id: "Peningkatan fitur & perbaikan isu", en: "Feature enhancement & issue fixing" },
      { id: "Dukungan operasional", en: "Operational support" },
    ],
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
    keyWork: [
      { id: "Pengembangan aplikasi web", en: "Web application development" },
      { id: "Integrasi API & layanan enterprise", en: "API integration & enterprise services" },
      { id: "Dukungan implementasi", en: "Implementation support" },
    ],
  },
];

export type SnapshotIcon = "code" | "layers" | "rocket";

export const careerSnapshot: { icon: SnapshotIcon; value: string; label: Localized }[] = [
  { icon: "code", value: "3+", label: { id: "Tahun Pengalaman", en: "Years of Experience" } },
  { icon: "layers", value: "3", label: { id: "Proyek Utama", en: "Major Projects" } },
  { icon: "rocket", value: "5+", label: { id: "Solusi Digital", en: "Digital Solutions" } },
];

export const coreFocus: string[] = [
  "Backend Development",
  "System Integration",
  "Data & Analytics",
  "Enterprise Solutions",
];
