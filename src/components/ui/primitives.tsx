"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { useLocale } from "@/i18n/locale-provider";
import type { Localized } from "@/i18n/types";
import { Reveal } from "./reveal";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-[11px] font-bold uppercase tracking-[0.14em] text-ink", className)}>
      {children}
    </p>
  );
}

type SectionHeaderProps = {
  eyebrow: Localized;
  title: Localized;
  /** Bagian judul yang diberi warna aksen biru (harus ada di dalam teks judul). */
  highlight?: Localized;
  description?: Localized;
  aside?: ReactNode;
  className?: string;
};

function HighlightedTitle({ text, highlight }: { text: string; highlight?: string }) {
  const index = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || index === -1) return text;
  return (
    <>
      {text.slice(0, index)}
      <span className="text-primary">{highlight}</span>
      {text.slice(index + highlight.length)}
    </>
  );
}

export function SectionHeader({ eyebrow, title, highlight, description, aside, className }: SectionHeaderProps) {
  const { t } = useLocale();
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div>
        <Eyebrow>{t(eyebrow)}</Eyebrow>
        <h2 className="mt-2 text-[28px] font-extrabold leading-tight tracking-[-0.02em] text-ink sm:text-[34px]">
          <HighlightedTitle text={t(title)} highlight={highlight && t(highlight)} />
        </h2>
        {description && <p className="mt-2 text-sm text-muted">{t(description)}</p>}
      </div>
      {aside}
    </Reveal>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md bg-chip px-2.5 py-1 text-[11px] font-semibold text-ink-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Tombol kotak gelap dengan panah ↗ (link dibiarkan kosong dulu). */
export function ArrowSquare({ label, href, className }: { label: string; href?: string; className?: string }) {
  return (
    <a
      href={href ?? "#"}
      aria-label={label}
      onClick={href ? undefined : (e) => e.preventDefault()}
      className={cn(
        "group/arrow grid size-9 shrink-0 place-items-center rounded-lg bg-ink text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:shadow-lg hover:shadow-primary/30",
        className,
      )}
    >
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/arrow:-translate-y-px group-hover/arrow:translate-x-px" strokeWidth={2.4} />
    </a>
  );
}
