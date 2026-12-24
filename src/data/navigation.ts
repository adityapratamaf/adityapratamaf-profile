import type { Localized } from "@/i18n/types";

export type NavItem = { id: string; label: Localized };

/** Urutan harus sama dengan urutan section di halaman (untuk penanda menu aktif). */
export const navItems: NavItem[] = [
  { id: "beranda", label: { id: "Beranda", en: "Home" } },
  { id: "profil", label: { id: "Profil", en: "Profile" } },
  { id: "portofolio", label: { id: "Portofolio", en: "Portfolio" } },
  { id: "karya", label: { id: "Karya", en: "Work" } },
  { id: "catatan", label: { id: "Catatan", en: "Notes" } },
];
