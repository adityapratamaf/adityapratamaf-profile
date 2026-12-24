export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "id";

/** Teks dua bahasa. Semua konten yang tampil di halaman memakai tipe ini. */
export type Localized = Record<Locale, string>;
