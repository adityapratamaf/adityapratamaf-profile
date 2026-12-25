/**
 * Teks antarmuka (judul section, label tombol, dll.) dalam dua bahasa.
 * Konten seperti proyek, karier, dan skill ada di folder src/data.
 */
export const ui = {
  nav: {
    contact: { id: "Hubungi Saya", en: "Contact Me" },
    openMenu: { id: "Buka menu", en: "Open menu" },
    closeMenu: { id: "Tutup menu", en: "Close menu" },
    switchLanguage: { id: "Ganti bahasa", en: "Switch language" },
  },
  hero: {
    titleLine1: { id: "Membangun Sistem Digital", en: "Building Digital Systems" },
    titleLine2: { id: "yang Kokoh dan", en: "That Are Robust and" },
    titleHighlight: { id: "Berdampak.", en: "Impactful." },
    viewPortfolio: { id: "Lihat Portofolio", en: "View Portfolio" },
    location: { id: "Lokasi", en: "Location" },
    availability: { id: "Ketersediaan", en: "Availability" },
    coreDomains: { id: "Core Domains", en: "Core Domains" },
  },
  architecture: {
    eyebrow: { id: "Arsitektur Solusi", en: "Solution Architecture" },
    titleLine1: { id: "Enterprise", en: "Enterprise" },
    titleLine2: { id: "Application &", en: "Application &" },
    titleHighlight: { id: "Data Platform", en: "Data Platform" },
    description: {
      id: "Arsitektur berlapis yang modular, terintegrasi, dan siap skala enterprise, dengan fondasi manajemen data yang lebih terstruktur.",
      en: "A layered architecture that is modular, integrated, and enterprise-ready, built on a more structured data management foundation.",
    },
    users: { id: "Pengguna & Kanal Akses", en: "Users & Access Channels" },
    integrations: { id: "Integrasi Eksternal", en: "External Integrations" },
    capabilities: { id: "Kapabilitas Pendukung", en: "Supporting Capabilities" },
    infrastructure: { id: "Infrastruktur & Platform", en: "Infrastructure & Platform" },
  },
  portfolio: {
    eyebrow: { id: "Portofolio", en: "Portfolio" },
    title: { id: "Sistem Produksi Teruji", en: "Proven Production Systems" },
    highlight: { id: "Teruji", en: "Proven" },
    description: {
      id: "Berbagai proyek sistem digital yang telah dikembangkan dan digunakan dalam lingkungan produksi.",
      en: "Digital system projects that have been built and are running in production environments.",
    },
    count: { id: "Proyek Unggulan", en: "Featured Projects" },
    open: { id: "Buka proyek", en: "Open project" },
  },
  competencies: {
    eyebrow: { id: "Kompetensi", en: "Competencies" },
    title: { id: "Technical Toolbox & Competencies", en: "Technical Toolbox & Competencies" },
    highlight: { id: "Competencies", en: "Competencies" },
    description: {
      id: "Tools, framework, dan teknologi yang saya gunakan untuk membangun solusi digital end-to-end.",
      en: "Tools, frameworks, and technologies I use to build end-to-end digital solutions.",
    },
    more: { id: "lainnya", en: "more" },
    less: { id: "Sembunyikan", en: "Show less" },
  },
  principles: {
    eyebrow: { id: "Prinsip Kerja", en: "Working Principles" },
    title: { id: "Cara Saya Membangun Sistem", en: "How I Build Systems" },
    highlight: { id: "Sistem", en: "Systems" },
    description: {
      id: "Alur dan prinsip yang saya terapkan dalam setiap pengembangan sistem, dari kebutuhan hingga operasional.",
      en: "The workflow and principles I apply to every system I build, from requirements to operations.",
    },
  },
  career: {
    eyebrow: { id: "Perjalanan Karier", en: "Career Path" },
    title: { id: "Career Journey", en: "Career Journey" },
    highlight: { id: "Journey", en: "Journey" },
    description: {
      id: "Perjalanan profesional saya dalam membangun solusi digital di berbagai proyek enterprise.",
      en: "My professional journey building digital solutions across enterprise projects.",
    },
    current: { id: "Current", en: "Current" },
    keyWork: { id: "Key Work", en: "Key Work" },
    viewMore: { id: "Lihat Lebih Banyak", en: "View More" },
    viewLess: { id: "Tampilkan Lebih Sedikit", en: "View Less" },
    snapshot: { id: "Career Snapshot", en: "Career Snapshot" },
    coreFocus: { id: "Core Focus", en: "Core Focus" },
  },
  notes: {
    eyebrow: { id: "Catatan Teknis", en: "Technical Notes" },
    title: { id: "Technical Notes & Writing", en: "Technical Notes & Writing" },
    highlight: { id: "Writing", en: "Writing" },
    description: {
      id: "Tulisan, eksplorasi teknis, dan catatan pengembangan seputar teknologi, arsitektur, dan pengalaman saya.",
      en: "Writing, technical explorations, and development notes on technology, architecture, and my experience.",
    },
    viewAll: { id: "Lihat Semua Catatan", en: "View All Notes" },
    open: { id: "Baca catatan", en: "Read note" },
  },
  contact: {
    titleLead: { id: "Let’s", en: "Let’s" },
    titleBox: { id: "talk.", en: "talk." },
    descriptionLine1: {
      id: "Punya ide, proyek, atau kebutuhan pengembangan sistem?",
      en: "Have an idea, a project, or a system to build?",
    },
    descriptionLine2: {
      id: "Saya terbuka untuk berdiskusi dan berkolaborasi.",
      en: "I’m open to discussing and collaborating.",
    },
  },
  footer: {
    rights: { id: "Hak cipta dilindungi.", en: "All rights reserved." },
    partnership: {
      id: "Digital Experience in Partnership with",
      en: "Digital Experience in Partnership with",
    },
  },
} as const;
