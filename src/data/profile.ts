import type { Localized } from "@/i18n/types";
// Static import: Next.js memberi hash dari isi file, jadi foto yang ditimpa dengan
// nama sama langsung ter-update (tidak tertahan cache).
import heroPhoto from "../../public/photo/adityapratamaf.png";

export const profile = {
  name: "Aditya Febriono",
  role: "Software Engineer · Solution Architect",
  email: "adityapratamaf@outlook.com",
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
    id: "Enterprise Application, Data Platform, Geospasial, Analytics",
    en: "Enterprise Application, Data Platform, Geospatial, Analytics",
  } satisfies Localized,
  socials: {
    linkedin: { label: "linkedin.com/in/adityapratamaf", url: "https://www.linkedin.com/in/adityapratamaf/" },
    instagram: { label: "instagram.com/adityapratamaf", url: "https://www.instagram.com/adityapratamaf/" },
    github: { label: "github.com/adityapratamaf", url: "https://github.com/adityapratamaf" },
    youtube: { label: "YouTube", url: "https://youtube.com" },
  },
  images: {
    // PNG berlatar transparan (cutout) agar tampil di depan bentuk biru.
    hero: heroPhoto,
  },
  year: 2026,
};

export const mailto = `mailto:${profile.email}`;
