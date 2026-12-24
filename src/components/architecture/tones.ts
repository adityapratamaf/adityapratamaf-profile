import type { LayerTone } from "@/data/architecture";

/** Kelas warna per layer, dipakai di diagram & kartu kanan. */
export const toneStyles: Record<
  LayerTone,
  { row: string; icon: string; activeRing: string; badge: string; cardActive: string }
> = {
  blue: {
    row: "bg-[var(--tone-blue-bg)] border-[var(--tone-blue-line)]",
    icon: "text-[var(--tone-blue-ink)]",
    activeRing: "shadow-[0_0_0_2px_var(--tone-blue-line),0_12px_30px_-12px_rgb(37_99_235/0.35)]",
    badge: "bg-[var(--tone-blue-bg)] text-[var(--tone-blue-ink)] border-[var(--tone-blue-line)]",
    cardActive: "border-l-[var(--tone-blue-ink)]",
  },
  purple: {
    row: "bg-[var(--tone-purple-bg)] border-[var(--tone-purple-line)]",
    icon: "text-[var(--tone-purple-ink)]",
    activeRing: "shadow-[0_0_0_2px_var(--tone-purple-line),0_12px_30px_-12px_rgb(124_77_255/0.35)]",
    badge: "bg-[var(--tone-purple-bg)] text-[var(--tone-purple-ink)] border-[var(--tone-purple-line)]",
    cardActive: "border-l-[var(--tone-purple-ink)]",
  },
  orange: {
    row: "bg-[var(--tone-orange-bg)] border-[var(--tone-orange-line)]",
    icon: "text-[var(--tone-orange-ink)]",
    activeRing: "shadow-[0_0_0_2px_var(--tone-orange-line),0_12px_30px_-12px_rgb(242_138_26/0.35)]",
    badge: "bg-[var(--tone-orange-bg)] text-[var(--tone-orange-ink)] border-[var(--tone-orange-line)]",
    cardActive: "border-l-[var(--tone-orange-ink)]",
  },
  solid: {
    row: "bg-gradient-to-r from-primary to-primary-strong border-primary-strong",
    icon: "text-white",
    activeRing: "shadow-[0_0_0_3px_rgb(37_99_235/0.2),0_16px_36px_-12px_rgb(37_99_235/0.6)]",
    badge: "bg-[var(--tone-blue-bg)] text-[var(--tone-blue-ink)] border-[var(--tone-blue-line)]",
    cardActive: "border-l-[var(--tone-blue-ink)]",
  },
};
