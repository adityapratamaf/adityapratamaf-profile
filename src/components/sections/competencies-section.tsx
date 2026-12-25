"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Cloud, CodeXml, Database, Layers, Monitor, ShieldCheck, type LucideIcon } from "lucide-react";
import { TechIcon } from "@/components/icons/tech-icons";
import { SectionHeader } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { competencies, type Competency, type CompetencyIcon } from "@/data/competencies";
import { ui } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/locale-provider";

const icons: Record<CompetencyIcon, LucideIcon> = {
  code: CodeXml,
  monitor: Monitor,
  layers: Layers,
  database: Database,
  cloud: Cloud,
  shield: ShieldCheck,
};

const chipClass =
  "inline-flex items-center gap-1.5 rounded-lg bg-chip px-2.5 py-1.5 text-[11.5px] font-semibold text-ink";
const moreClass =
  "inline-flex items-center rounded-lg bg-soft px-2.5 py-1.5 text-[11.5px] font-bold text-primary transition-colors hover:bg-primary hover:text-white";

/** Jumlah baris chip yang tampil sebelum dipotong tombol "+N more" (termasuk baris tombolnya). */
const MAX_ROWS = 4;

/** Simulasi flex-wrap: berapa baris yang dibutuhkan untuk deretan lebar chip ini. */
function countRows(widths: number[], maxWidth: number, gap: number) {
  let rows = 1;
  let x = 0;
  for (const w of widths) {
    if (x === 0) x = w;
    else if (x + gap + w <= maxWidth - 1) x += gap + w;
    else {
      rows += 1;
      x = w;
    }
  }
  return rows;
}

/**
 * Menghitung berapa chip yang muat dalam MAX_ROWS baris (beserta tombol "+N more")
 * sesuai lebar kartu saat ini, dan tinggi minimum area chip agar semua kartu sama tinggi.
 */
function useChipFit(count: number, deps: unknown) {
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ limit: number; minHeight: number } | null>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const measure = measureRef.current;
    if (!container || !measure) return;

    const calc = () => {
      const style = getComputedStyle(container);
      const gap = parseFloat(style.columnGap) || 0;
      const rowGap = parseFloat(style.rowGap) || 0;
      const maxWidth = container.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const nodes = Array.from(measure.children) as HTMLElement[];
      const chips = nodes.slice(0, count).map((n) => n.getBoundingClientRect().width);
      const moreWidth = nodes[count].getBoundingClientRect().width;
      const rowHeight = nodes[0]?.getBoundingClientRect().height ?? 0;
      const minHeight = rowHeight * MAX_ROWS + rowGap * (MAX_ROWS - 1);

      if (countRows(chips, maxWidth, gap) <= MAX_ROWS) {
        setFit({ limit: count, minHeight });
        return;
      }
      let limit = count - 1;
      while (limit > 0 && countRows([...chips.slice(0, limit), moreWidth], maxWidth, gap) > MAX_ROWS) limit -= 1;
      setFit({ limit, minHeight });
    };

    calc();
    // Hitung ulang saat lebar kartu berubah, saat lebar chip berubah,
    // dan setelah web font selesai dimuat (font fallback lebih sempit).
    const observer = new ResizeObserver(calc);
    observer.observe(container);
    for (const node of Array.from(measure.children)) observer.observe(node);
    let active = true;
    document.fonts?.ready.then(() => active && calc());
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [count, deps]);

  return { containerRef, measureRef, fit, setFit };
}

function CompetencyCard({ item }: { item: Competency }) {
  const { t, locale } = useLocale();
  const [showAll, setShowAll] = useState(false);
  const Icon = icons[item.icon];
  const total = item.tools.length;
  const { containerRef, measureRef, fit, setFit } = useChipFit(total, locale);
  // Sebelum terukur (render server), tampilkan 8 chip dulu.
  const limit = fit?.limit ?? Math.min(total, 8);
  const hidden = total - limit;
  const tools = showAll ? item.tools : item.tools.slice(0, limit);

  // Koreksi akhir dari layout asli: bila elemen terakhir (tombol "+N more" atau chip terakhir)
  // ternyata jatuh ke baris ke-5 (mis. karena pembulatan subpixel), kurangi satu chip lagi.
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!fit || showAll || !container) return;
    const items = Array.from(container.children).filter((el) => !el.hasAttribute("aria-hidden"));
    const first = items[0]?.getBoundingClientRect();
    const last = items[items.length - 1]?.getBoundingClientRect();
    if (!first || !last) return;
    const rowGap = parseFloat(getComputedStyle(container).rowGap) || 0;
    const row = Math.round((last.top - first.top) / (first.height + rowGap));
    if (row >= MAX_ROWS && fit.limit > 1) setFit({ ...fit, limit: fit.limit - 1 });
  });

  return (
    <article className="card group flex h-full flex-col gap-5 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] sm:flex-row sm:p-6">
      {/* Kiri: ikon, judul, deskripsi */}
      <div className="flex gap-4 sm:w-[200px] sm:shrink-0 lg:w-[215px]">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-soft">
          <Icon
            className="size-6 text-primary transition-transform duration-300 group-hover:scale-110"
            strokeWidth={1.8}
          />
        </span>
        <div className="min-w-0">
          <h3 className="text-[15px] font-extrabold leading-snug text-ink">{item.title}</h3>
          <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{t(item.description)}</p>
        </div>
      </div>

      {/* Kanan: tech stack, maksimal 4 baris (termasuk tombol "+N more") */}
      <div
        ref={containerRef}
        style={fit && !showAll ? { minHeight: fit.minHeight } : undefined}
        className="relative flex min-w-0 flex-1 flex-wrap content-start gap-2 border-t border-line pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0"
      >
        {tools.map((tool) => (
          <span key={tool} className={chipClass}>
            <TechIcon name={tool} />
            {tool}
          </span>
        ))}
        {hidden > 0 && (
          <button type="button" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll} className={moreClass}>
            {showAll ? t(ui.competencies.less) : `+${hidden} ${t(ui.competencies.more)}`}
          </button>
        )}

        {/* Salinan tak terlihat untuk mengukur lebar tiap chip */}
        <div aria-hidden className="pointer-events-none invisible absolute inset-x-0 top-0 h-0 overflow-hidden">
          <div ref={measureRef} className="flex flex-wrap gap-2">
            {item.tools.map((tool) => (
              <span key={tool} className={chipClass}>
                <TechIcon name={tool} />
                {tool}
              </span>
            ))}
            <span className={moreClass}>{`+${total} ${t(ui.competencies.more)}`}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function CompetenciesSection() {
  return (
    <section id="karya" className="container-shell section-y">
      <SectionHeader
        eyebrow={ui.competencies.eyebrow}
        title={ui.competencies.title}
        highlight={ui.competencies.highlight}
        description={ui.competencies.description}
      />
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {competencies.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06}>
            <CompetencyCard item={item} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
