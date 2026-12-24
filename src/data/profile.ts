import type { Localized } from "@/i18n/types";

export const profile = {
  name: "Aditya Febriono",
  role: "Software Engineer · Solution Architect",
  email: "adityapratamaf18@gmail.com",
  intro: {
    id: "Saya Aditya Febriono, seorang Software Engineer dengan fokus pada pengembangan sistem enterprise, integrasi data, dan solusi digital yang memberikan nilai nyata bagi bisnis.",
    en: "I’m Aditya Febriono, a Software Engineer focused on building enterprise systems, data integration, and digital solutions that deliver real value to businesses.",
  } satisfies Localized,
  location: {
    id: "Jakarta, Indonesia",
    en: "Jakarta, Indonesia",
  } satisfies Localized,
  availability: {
    id: "Terbuka untuk Proyek",
    en: "Open for Projects",
  } satisfies Localized,
  coreDomains: {
    id: "Enterprise Systems, Geospasial, Analytics, Event Platform",
    en: "Enterprise Systems, Geospatial, Analytics, Event Platform",
  } satisfies Localized,
  socials: {
    linkedin: { label: "linkedin.com/in/adityafebriono", url: "https://linkedin.com/in/adityafebriono" },
    github: { label: "github.com/adityafebriono", url: "https://github.com/adityafebriono" },
    youtube: { label: "YouTube", url: "https://youtube.com" },
  },
  images: {
    // TODO: ganti dengan foto asli, mis. "/images/hero.png" di folder public/
    // Foto berlatar polos terang paling bagus: latarnya "hilang" menyatu dengan bentuk biru.
    hero: "https://images.unsplash.com/photo-1633332755192-727a05c4013d",
    career: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7",
  },
  year: 2026,
};

export const mailto = `mailto:${profile.email}`;
