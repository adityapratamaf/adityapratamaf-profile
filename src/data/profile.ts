import type { Localized } from "@/i18n/types";
// Static import: Next.js memberi hash dari isi file, jadi foto yang ditimpa dengan
// nama sama langsung ter-update (tidak tertahan cache).
import heroPhoto from "../../public/photo/adityapratamaf.png";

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
    // PNG berlatar transparan (cutout) agar tampil di depan bentuk biru.
    hero: heroPhoto,
    career: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7",
  },
  year: 2026,
};

export const mailto = `mailto:${profile.email}`;
