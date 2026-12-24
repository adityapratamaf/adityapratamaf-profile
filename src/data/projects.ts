import type { Localized } from "@/i18n/types";

export type Project = {
  title: string;
  tech: string[];
  description: Localized;
  /** Kosongkan dulu; nanti bisa diisi URL halaman detail atau link luar. */
  href?: string;
};

export const projects: Project[] = [
  {
    title: "Flammable Gas Detection Platform",
    tech: [".NET", "PostGIS", "SQL Server"],
    description: {
      id: "Platform deteksi kebocoran gas berbasis integrasi data sensor, geospasial, dan analitik untuk mendukung keselamatan operasional di lingkungan refinery.",
      en: "A gas leak detection platform integrating sensor data, geospatial data, and analytics to support operational safety in refinery environments.",
    },
  },
  {
    title: "World Monitoring Analytics",
    tech: ["Next.js", "TanStack Query", "Analytics"],
    description: {
      id: "Platform pemantauan geopolitik, market, dan kesehatan global dengan integrasi berbagai sumber data (UCDP, Unrest, WHO) serta analitik dan AI insight.",
      en: "A global geopolitical, market, and health monitoring platform integrating multiple data sources (UCDP, Unrest, WHO) with analytics and AI insights.",
    },
  },
  {
    title: "SHD IPM",
    tech: [".NET", "CQRS", "SQL Server"],
    description: {
      id: "Sistem manajemen inventori (Integrated Plant Management) dengan arsitektur Clean Architecture, CQRS (MediatR), dan integrasi ke DWH Pertamina.",
      en: "An inventory management system (Integrated Plant Management) built with Clean Architecture, CQRS (MediatR), and integration with Pertamina’s DWH.",
    },
  },
  {
    title: "Movement Photobooth",
    tech: ["Next.js", "Laravel", "Vite"],
    description: {
      id: "Platform photobooth multi-tenant untuk berbagai event, dilengkapi fitur cetak, upload cloud, barcode, dan manajemen event.",
      en: "A multi-tenant photobooth platform for events, with printing, cloud upload, barcodes, and event management.",
    },
  },
  {
    title: "MovementEvent",
    tech: ["Laravel", "Blade", "Tailwind"],
    description: {
      id: "Sistem manajemen tamu undangan (wedding guest management) untuk event pernikahan dengan registrasi, QR check-in, dan manajemen kehadiran.",
      en: "A wedding guest management system with registration, QR check-in, and attendance management.",
    },
  },
];
