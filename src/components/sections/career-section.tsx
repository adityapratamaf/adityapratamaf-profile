"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  ChartNoAxesColumn,
  ChevronDown,
  CircleCheck,
  CodeXml,
  Layers,
  Target,
  type LucideIcon,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/primitives";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { career, careerSnapshot, coreFocus, type CareerItem, type CareerRole, type SnapshotIcon } from "@/data/career";
import { ui } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/locale-provider";
import { cn } from "@/lib/cn";

const snapshotIcons: Record<SnapshotIcon, LucideIcon> = {
  code: CodeXml,
  building: Building2,
  layers: Layers,
};

/** Jumlah posisi yang tampil sebelum tombol "View More". */
const INITIAL_VISIBLE = 3;

const rowClass =
  "relative grid grid-cols-[20px_minmax(0,1fr)] gap-x-3 md:grid-cols-[20px_104px_minmax(0,1fr)] md:gap-x-4";

function CompanyLogo({ logo, company }: { logo: CareerItem["logo"]; company: string }) {
  return (
    <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-white shadow-[0_4px_12px_rgb(13_19_51/0.1)]">
      {typeof logo === "string" ? (
        <span className="text-[14px] font-extrabold tracking-tight text-primary">{logo}</span>
      ) : (
        <Image src={logo} alt={`Logo ${company}`} sizes="44px" className="size-full object-contain p-1" />
      )}
    </span>
  );
}

/** Baris jabatan: "Role — Klien". */
function RoleTitle({ role, className }: { role: CareerRole; className?: string }) {
  return (
    <p className={cn("text-[12.5px] font-bold text-ink", className)}>
      {role.role}
      {role.client && (
        <>
          {" "}
          — <span className="text-primary">{role.client}</span>
        </>
      )}
    </p>
  );
}

function KeyWork({ role }: { role: CareerRole }) {
  const { t } = useLocale();
  return (
    <div className="border-t border-line pt-4 md:w-[230px] lg:w-[255px] md:border-l md:border-t-0 md:pl-6 md:pt-0">
      <span className="inline-block rounded-md bg-soft px-3 py-1 text-[11.5px] font-bold text-primary">
        {t(ui.career.keyWork)}
      </span>
      <ul className="mt-2.5 space-y-1.5">
        {role.keyWork.map((work) => (
          <li key={work.en} className="flex items-start gap-2.5 text-[12px] text-ink-soft">
            <span aria-hidden className="mt-[6px] size-1.5 shrink-0 rounded-full bg-primary" />
            {t(work)}
          </li>
        ))}
      </ul>
    </div>
  );
}

const roleGrid = "grid gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:gap-6";

/** Isi satu baris timeline: titik, periode, dan kartu. */
function CareerRow({ item }: { item: CareerItem }) {
  const { t } = useLocale();
  const multiRole = item.roles.length > 1;
  return (
    <>
      {/* Titik timeline */}
      <span
        aria-hidden
        className={cn(
          "relative z-10 mt-[30px] size-5 rounded-full border-2 bg-background",
          item.current
            ? "border-primary bg-primary shadow-[0_0_0_5px_rgb(37_99_235/0.15)]"
            : "border-primary",
        )}
      />

      {/* Periode */}
      <div className="col-start-2 mb-3 flex items-center gap-2 md:mb-0 md:mt-4 md:flex-col md:items-start md:gap-2">
        <span
          className={cn(
            "rounded-xl px-3 py-2 text-left text-[12px] font-extrabold leading-snug md:w-full",
            item.current
              ? "bg-gradient-to-br from-primary to-primary-strong text-white shadow-[0_6px_16px_rgb(37_99_235/0.3)]"
              : "bg-soft text-ink",
          )}
        >
          {t(item.period)}
        </span>
        {item.current && (
          <span className="rounded-md bg-soft px-2.5 py-0.5 text-[11px] font-bold text-primary">
            {t(ui.career.current)}
          </span>
        )}
      </div>

      {/* Kartu */}
      <article
        className={cn(
          "card col-start-2 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] md:col-start-3",
          item.current && "border-primary/25 bg-gradient-to-br from-[#eff6ff] to-[#f8fbff]",
        )}
      >
        {multiRole ? (
          <>
            {/* Header perusahaan, lalu daftar posisi dengan garis timeline kecil di bawah logo */}
            <div className="flex items-center gap-3.5">
              <CompanyLogo logo={item.logo} company={item.company} />
              <div className="min-w-0">
                <h3 className="text-[16px] font-extrabold leading-tight text-ink">{item.company}</h3>
                {/* Alur perkembangan peran: posisi paling lama → posisi terbaru */}
                <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-[12px] font-semibold text-muted">
                  {item.roles[item.roles.length - 1].role}
                  <ArrowRight aria-hidden className="size-3.5 text-primary" strokeWidth={2.4} />
                  <span className="text-primary">{item.roles[0].role}</span>
                </p>
              </div>
            </div>
            <ol className="relative mt-5 space-y-6">
              {item.roles.map((role, i) => (
                <li key={role.period.en} className={cn(roleGrid, "relative pl-[58px]")}>
                  {/* Garis penghubung ke posisi berikutnya */}
                  {i < item.roles.length - 1 && (
                    <span aria-hidden className="absolute -bottom-6 left-[21px] top-[15px] w-0.5 bg-primary/15" />
                  )}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-[16px] top-[3px] size-3 rounded-full border-2 border-primary",
                      i === 0 && item.current ? "bg-primary ring-4 ring-primary/15" : "bg-white",
                    )}
                  />
                  <div className="min-w-0">
                    <RoleTitle role={role} />
                    <span className="mt-1.5 inline-block rounded-md bg-white px-2 py-0.5 text-[10.5px] font-semibold text-muted ring-1 ring-line">
                      {t(role.period)}
                    </span>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-ink-soft">{t(role.description)}</p>
                  </div>
                  <KeyWork role={role} />
                </li>
              ))}
            </ol>
          </>
        ) : (
          item.roles.map((role) => (
            <div key={role.period.en} className={roleGrid}>
              <div className="min-w-0">
                <div className="flex items-start gap-3.5">
                  <CompanyLogo logo={item.logo} company={item.company} />
                  <div className="min-w-0">
                    <h3 className="text-[16px] font-extrabold leading-tight text-ink">{item.company}</h3>
                    <RoleTitle role={role} className="mt-1" />
                  </div>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-ink-soft">{t(role.description)}</p>
              </div>
              <KeyWork role={role} />
            </div>
          ))
        )}
      </article>
    </>
  );
}

export function CareerSection() {
  const { t } = useLocale();
  const [expanded, setExpanded] = useState(false);
  const hiddenCount = career.length - INITIAL_VISIBLE;

  return (
    <section className="container-shell section-y">
      <SectionHeader
        eyebrow={ui.career.eyebrow}
        title={ui.career.title}
        highlight={ui.career.highlight}
        description={ui.career.description}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-8">
        {/* Timeline karier */}
        <div>
          <ol className="relative space-y-5">
            <motion.span
              aria-hidden
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="absolute bottom-0 left-[9px] top-8 w-px origin-top bg-primary/30"
            />
            {career.slice(0, INITIAL_VISIBLE).map((item, i) => (
              <RevealItem key={item.period.en} delay={0.1 + i * 0.12} className={rowClass}>
                <CareerRow item={item} />
              </RevealItem>
            ))}
            <AnimatePresence initial={false}>
              {expanded &&
                career.slice(INITIAL_VISIBLE).map((item, i) => (
                  <motion.li
                    key={item.period.en}
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.35, delay: i * 0.08 } }}
                    exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
                    className={rowClass}
                  >
                    <CareerRow item={item} />
                  </motion.li>
                ))}
            </AnimatePresence>
          </ol>

          {hiddenCount > 0 && (
            <div className="mt-5 flex justify-center md:pl-[156px]">
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-white px-5 py-2.5 text-[13px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-[0_10px_24px_-14px_rgb(37_99_235/0.45)]"
              >
                {t(expanded ? ui.career.viewLess : ui.career.viewMore)}
                {!expanded && <span className="text-muted">(+{hiddenCount})</span>}
                <ChevronDown className={cn("size-4 transition-transform duration-300", expanded && "rotate-180")} />
              </button>
            </div>
          )}
        </div>

        {/* Ringkasan karier */}
        <Reveal delay={0.2} className="lg:border-l lg:border-line lg:pl-7">
          <h3 className="flex items-center gap-2.5 text-[17px] font-extrabold text-ink">
            <ChartNoAxesColumn className="size-6 text-primary" strokeWidth={2.2} />
            {t(ui.career.snapshot)}
          </h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {careerSnapshot.map((stat) => {
              const Icon = snapshotIcons[stat.icon];
              return (
                <li
                  key={stat.icon}
                  className="group flex items-center gap-4 rounded-xl bg-soft/70 px-4 py-3 transition-colors duration-300 hover:bg-soft"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white shadow-[0_2px_8px_rgb(13_19_51/0.06)]">
                    <Icon className="size-6 text-primary transition-transform duration-300 group-hover:scale-110" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-[22px] font-extrabold leading-none text-ink">{stat.value}</p>
                    <p className="mt-1 text-[12.5px] font-medium text-ink-soft">{t(stat.label)}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 border-t border-line pt-6">
            <h3 className="flex items-center gap-2.5 text-[17px] font-extrabold text-ink">
              <Target className="size-6 text-primary" strokeWidth={2.2} />
              {t(ui.career.coreFocus)}
            </h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {coreFocus.map((focus) => (
                <li key={focus} className="flex items-center gap-3 text-[13.5px] font-medium text-ink-soft">
                  <CircleCheck className="size-5 shrink-0 fill-primary text-white" strokeWidth={2.2} />
                  {focus}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
