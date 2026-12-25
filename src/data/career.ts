import type { Localized } from "@/i18n/types";

export type CareerItem = {
  role: string;
  company: string;
  /** Klien / unit (ditampilkan biru setelah jabatan). Kosongkan bila tidak ada. */
  client?: string;
  /** Logo kartu: "sigma" = ikon Σ, selain itu inisial perusahaan (mis. "MK"). */
  logo: string;
  period: Localized;
  description: Localized;
  keyWork: Localized[];
  /** true = posisi saat ini (badge periode biru + label "Current"). */
  current?: boolean;
};

/** Diurutkan dari yang terbaru. 3 teratas tampil, sisanya lewat tombol "View More". */
export const career: CareerItem[] = [
  {
    role: "Fullstack Developer",
    company: "PT Sigma Cipta Utama",
    client: "PT Pertamina – Pertamina Digital Hub",
    logo: "sigma",
    period: { id: "Apr 2026 – Sekarang", en: "Apr 2026 – Present" },
    description: {
      id: "Merancang dan mengembangkan aplikasi web untuk kebutuhan bisnis holding dan subholding Pertamina, mulai dari analisis kebutuhan hingga implementasi solusi teknologi.",
      en: "Designing and developing web applications for the business needs of Pertamina’s holding and subholdings, from requirements analysis to technology solution implementation.",
    },
    keyWork: [
      { id: "Platform Remote Sensing & Flammable Gas Detection", en: "Remote Sensing & Flammable Gas Detection platform" },
      { id: "Integrated Planning & Monitoring (IPM) distribusi BBM", en: "Integrated Planning & Monitoring (IPM) for fuel distribution" },
      { id: "Simulasi rute & analisis efektivitas distribusi", en: "Route simulation & delivery effectiveness analysis" },
    ],
    current: true,
  },
  {
    role: "Backend Developer",
    company: "PT Sigma Cipta Utama",
    client: "Head Office",
    logo: "sigma",
    period: { id: "Des 2025 – Apr 2026", en: "Dec 2025 – Apr 2026" },
    description: {
      id: "Mengembangkan dan memelihara backend Inameta Oil & Gas Data Management menggunakan C# dan .NET, termasuk RESTful API untuk mengelola jutaan data secara stabil dan skalabel.",
      en: "Developed and maintained the Inameta Oil & Gas Data Management backend using C# and .NET, including RESTful APIs for stable and scalable management of millions of records.",
    },
    keyWork: [
      { id: "Clean Architecture (maintainability naik ~40%)", en: "Clean Architecture (~40% better maintainability)" },
      { id: "Integrasi Keycloak, RabbitMQ & Docker", en: "Keycloak, RabbitMQ & Docker integration" },
      { id: "Pencarian data skala besar dengan Elasticsearch", en: "Large-scale data search with Elasticsearch" },
    ],
  },
  {
    role: "IT Developer",
    company: "PT Mitra Kemakmuran Line",
    client: "Harita Shipping Group",
    logo: "MK",
    period: { id: "Mei 2025 – Des 2025", en: "May 2025 – Dec 2025" },
    description: {
      id: "Mengembangkan, memelihara, dan menangani masalah aplikasi Laravel/PHP, termasuk fitur ERP, gudang, dan stock opname untuk mendukung kegiatan operasional dan logistik.",
      en: "Developed, maintained, and troubleshot Laravel/PHP applications, including ERP, warehouse, and stock opname features to support operational and logistics activities.",
    },
    keyWork: [
      { id: "Fitur ERP, gudang & stock opname", en: "ERP, warehouse & stock opname features" },
      { id: "Optimasi, backup & keamanan PostgreSQL", en: "PostgreSQL optimization, backup & security" },
      { id: "Deployment & monitoring server Linux", en: "Linux server deployment & monitoring" },
    ],
  },
  {
    role: "IT Development",
    company: "PT Sigma Cipta Utama",
    client: "Pertamina Upstream Data Center",
    logo: "sigma",
    period: { id: "Feb 2024 – Jan 2025", en: "Feb 2024 – Jan 2025" },
    description: {
      id: "Mengembangkan dan menyempurnakan fitur aplikasi Integrated Data Management (MDT) menggunakan .NET/C#, serta berkolaborasi dalam pengujian dan pemeliharaan aplikasi.",
      en: "Developed and enhanced features for the Integrated Data Management (MDT) application using .NET/C#, and collaborated on application testing and maintenance.",
    },
    keyWork: [
      { id: "Analisis bug, code review & troubleshooting", en: "Bug analysis, code review & troubleshooting" },
      { id: "Dokumentasi FSD, BRD, TSD, UAT & API", en: "FSD, BRD, TSD, UAT & API documentation" },
      { id: "Dukungan ISO/IEC 27001 & ISO 9001", en: "ISO/IEC 27001 & ISO 9001 support" },
    ],
  },
  {
    role: "ICT Staff",
    company: "Yayasan Pendidikan Daarul Falah",
    logo: "DF",
    period: { id: "Des 2022 – Jan 2024", en: "Dec 2022 – Jan 2024" },
    description: {
      id: "Mengelola data guru, pegawai, dan siswa di aplikasi pendidikan nasional, serta membangun aplikasi web untuk mengelola data yayasan secara terintegrasi.",
      en: "Managed teacher, employee, and student records in national education applications, and built a web application to manage foundation data in an integrated system.",
    },
    keyWork: [
      { id: "Aplikasi web data yayasan & keuangan", en: "Foundation data & finance web app" },
      { id: "Pemeliharaan hardware & jaringan LAN", en: "Hardware & LAN network maintenance" },
      { id: "Tim teknis ANBK", en: "ANBK technical team" },
    ],
  },
  {
    role: "Web Developer (Part-Time)",
    company: "PT Indo Bumi Lavanaa",
    logo: "IB",
    period: { id: "Des 2021 – Nov 2022", en: "Dec 2021 – Nov 2022" },
    description: {
      id: "Membangun website company profile dan sistem informasi berbasis web menggunakan PHP, WordPress, dan MySQL untuk mendigitalkan proses bisnis.",
      en: "Built a corporate profile website and web-based information systems using PHP, WordPress, and MySQL to digitize business processes.",
    },
    keyWork: [
      { id: "Website company profile (WordPress)", en: "Corporate profile website (WordPress)" },
      { id: "Sistem informasi tugas, proyek & keuangan", en: "Task, project & finance information systems" },
      { id: "SEO & materi pemasaran digital", en: "SEO & digital marketing materials" },
    ],
  },
];

export type SnapshotIcon = "code" | "building" | "layers";

/**
 * Ringkasan dari data karier di atas:
 * - Pengalaman: sejak Des 2021.
 * - Industri: Oil & Gas (Pertamina, Inameta), Shipping & Logistik (Harita), Pendidikan (Daarul Falah).
 * - Sistem enterprise: Remote Sensing / Flammable Gas Detection, IPM, Inameta Data Management,
 *   ERP & Warehouse Harita, Integrated Data Management (MDT).
 */
export const careerSnapshot: { icon: SnapshotIcon; value: string; label: Localized }[] = [
  { icon: "code", value: "5+", label: { id: "Tahun Pengalaman", en: "Years of Experience" } },
  { icon: "building", value: "3", label: { id: "Industri", en: "Industries" } },
  { icon: "layers", value: "5+", label: { id: "Sistem Enterprise", en: "Enterprise Systems" } },
];

export const coreFocus: string[] = [
  "Fullstack Web Development",
  "Backend & API Development",
  "Data Management & Integration",
  "Oil & Gas Digital Solutions",
];
