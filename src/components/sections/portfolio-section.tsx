"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Atom,
  ChevronLeft,
  ChevronRight,
  Database,
  Layers,
  MapPin,
  Search,
  SatelliteDish,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import { TechIcon } from "@/components/icons/tech-icons";
import { SectionHeader } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { projects, type Project, type ProjectIcon } from "@/data/projects";
import { ui } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/locale-provider";
import { cn } from "@/lib/cn";

const projectIcons: Record<ProjectIcon, LucideIcon> = {
  satellite: SatelliteDish,
  layers: Layers,
  search: Search,
  database: Database,
  warehouse: Warehouse,
};

/** Ikon chip khusus kartu proyek; nama lain memakai logo dari tech-icons. */
const chipIcons: Record<string, ReactNode> = {
  PostGIS: <MapPin aria-hidden className="size-3.5 shrink-0 text-ink" strokeWidth={2.2} />,
  Geospatial: <MapPin aria-hidden className="size-3.5 shrink-0 text-[#e53935]" strokeWidth={2.2} />,
  "SQL Server": <Database aria-hidden className="size-3.5 shrink-0 text-[#0078d4]" strokeWidth={2.2} />,
  CQRS: <Atom aria-hidden className="size-3.5 shrink-0 text-primary" strokeWidth={2.2} />,
};

function TechChip({ tool }: { tool: string }) {
  // Logo .NET berupa teks, jadi cukup tampilkan tulisannya dengan warna brand.
  if (tool === ".NET") {
    return (
      <span className="inline-flex items-center rounded-md bg-[#f1efff] px-1.5 py-1 text-[11px] font-extrabold text-[#512bd4]">
        .NET
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-chip px-1.5 py-1 text-[11px] font-semibold text-ink [&_svg]:size-3.5">
      {chipIcons[tool] ?? <TechIcon name={tool} />}
      {tool}
    </span>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = useLocale();
  const Icon = projectIcons[project.icon];
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden px-4 py-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
      <div className="flex items-start gap-3.5">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-soft">
          <Icon className="size-[22px] text-primary transition-transform duration-300 group-hover:scale-110" strokeWidth={1.9} />
        </span>
        <span className="text-[18px] font-extrabold leading-none text-primary">
          {String(index + 1).padStart(2, "0")}
        </span>
        <a
          href={project.href ?? "#"}
          aria-label={`${t(ui.portfolio.open)}: ${project.title}`}
          onClick={project.href ? undefined : (e) => e.preventDefault()}
          className="ml-auto grid size-8 shrink-0 place-items-center rounded-lg border border-line bg-white text-ink shadow-[0_2px_6px_rgb(13_19_51/0.06)] transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
        >
          <ArrowUpRight className="size-4" strokeWidth={2.4} />
        </a>
      </div>

      <h3 className="mt-4 min-h-[2lh] text-[16px] font-extrabold leading-snug text-ink transition-colors group-hover:text-primary">
        {project.title}
      </h3>
      <p className="mt-2 min-h-[4lh] text-[12.5px] leading-relaxed text-ink-soft">{t(project.description)}</p>

      <div className="relative z-10 mt-4 flex flex-wrap gap-1">
        {project.tech.map((tool) => (
          <TechChip key={tool} tool={tool} />
        ))}
      </div>

      {/* Ruang untuk ilustrasi */}
      <div className="h-[96px] shrink-0" />
      <Image
        src={project.cover}
        alt=""
        aria-hidden
        sizes="220px"
        className="pointer-events-none absolute bottom-0 right-0 h-[110px] w-auto max-w-[78%] origin-bottom-right object-contain object-right-bottom transition-transform duration-500 group-hover:scale-[1.04]"
      />
    </article>
  );
}

const navButton =
  "grid place-items-center transition-all duration-300 disabled:cursor-not-allowed";

export function PortfolioSection() {
  const { t } = useLocale();
  const trackRef = useRef<HTMLOListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 10);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [update]);

  /** Geser sejauh satu kartu. */
  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <section id="portofolio" className="container-shell section-y">
      <SectionHeader
        eyebrow={ui.portfolio.eyebrow}
        title={ui.portfolio.title}
        highlight={ui.portfolio.highlight}
        description={ui.portfolio.description}
        aside={
          <div className="flex items-center gap-3 sm:pb-1">
            <span className="inline-flex items-center gap-2 rounded-full bg-soft px-4 py-2 text-[13px] font-bold text-ink">
              <Layers className="size-[18px] text-primary" strokeWidth={2} />
              {projects.length} {t(ui.portfolio.count)}
            </span>
            <button
              type="button"
              aria-label="Previous"
              onClick={() => scrollBy(-1)}
              disabled={!canPrev}
              className={cn(
                navButton,
                "size-10 rounded-xl",
                canPrev ? "bg-primary text-white shadow-[0_8px_18px_-8px_rgb(37_99_235/0.6)] hover:bg-primary-strong" : "bg-soft text-ink",
              )}
            >
              <ChevronLeft className="size-5" strokeWidth={2.4} />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => scrollBy(1)}
              disabled={!canNext}
              className={cn(
                navButton,
                "size-10 rounded-xl",
                canNext ? "bg-primary text-white shadow-[0_8px_18px_-8px_rgb(37_99_235/0.6)] hover:bg-primary-strong" : "bg-soft text-ink",
              )}
            >
              <ChevronRight className="size-5" strokeWidth={2.4} />
            </button>
          </div>
        }
      />

      <Reveal delay={0.1} className="relative mt-8">
        <ol
          ref={trackRef}
          className="-mx-2 flex snap-x snap-mandatory scroll-px-2 gap-4 overflow-x-auto scroll-smooth px-2 pb-6 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project, i) => (
            <li key={project.title} className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]">
              <ProjectCard project={project} index={i} />
            </li>
          ))}
        </ol>

        {/* Panah bulat di sisi kiri & kanan */}
        {[
          { dir: -1 as const, enabled: canPrev, icon: ChevronLeft, pos: "-left-3 lg:-left-6", label: "Previous" },
          { dir: 1 as const, enabled: canNext, icon: ChevronRight, pos: "-right-3 lg:-right-6", label: "Next" },
        ].map(({ dir, enabled, icon: Arrow, pos, label }) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            onClick={() => scrollBy(dir)}
            disabled={!enabled}
            className={cn(
              navButton,
              pos,
              "absolute top-[calc(50%-12px)] z-20 hidden size-11 -translate-y-1/2 rounded-full bg-white text-ink shadow-[0_6px_20px_-6px_rgb(13_19_51/0.25)] hover:text-primary disabled:text-ink/25 disabled:hover:text-ink/25 sm:grid",
            )}
          >
            <Arrow className="size-5" strokeWidth={2.4} />
          </button>
        ))}
      </Reveal>
    </section>
  );
}
