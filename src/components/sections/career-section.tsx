"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeader } from "@/components/ui/primitives";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { career } from "@/data/career";
import { profile } from "@/data/profile";
import { ui } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/locale-provider";
import { cn } from "@/lib/cn";

export function CareerSection() {
  const { t } = useLocale();
  return (
    <section className="container-shell py-10 lg:py-12">
      <SectionHeader
        eyebrow={ui.career.eyebrow}
        title={ui.career.title}
        aside={
          <p className="max-w-[300px] text-[12.5px] leading-relaxed text-ink-soft/80 sm:pb-1">
            {t(ui.career.description)}
          </p>
        }
      />

      <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] md:gap-10 lg:gap-14">
        <Reveal className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-chip md:aspect-auto md:min-h-[320px]">
          <Image
            src={profile.images.career}
            alt={profile.name}
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover object-[50%_25%] transition-transform duration-700 hover:scale-105"
          />
        </Reveal>

        <ol className="relative">
          {/* Garis timeline */}
          <motion.span
            aria-hidden
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="absolute bottom-6 left-[5px] top-2 w-px origin-top bg-line"
          />
          {career.map((item, i) => (
            <RevealItem
              key={`${item.client}-${i}`}
              delay={0.1 + i * 0.12}
              className="relative pb-7 pl-9 last:pb-0"
            >
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-0 top-1.5 size-[11px] rounded-full border-2",
                    item.current
                      ? "border-primary bg-primary shadow-[0_0_0_4px_rgb(47_60_242/0.15)]"
                      : "border-ink/30 bg-background",
                  )}
                />
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1.5">
                  <h3 className="text-[14px] font-extrabold text-ink">
                    {item.role} — {item.company}
                  </h3>
                  <span className="rounded-md bg-soft px-2.5 py-1 text-[10.5px] font-bold text-ink-soft">
                    {t(item.period)}
                  </span>
                </div>
                <p className="mt-1.5 text-[12.5px] font-medium text-ink-soft">{item.client}</p>
                <p className="mt-0.5 max-w-[460px] text-[12.5px] leading-relaxed text-muted">
                  {t(item.description)}
                </p>
            </RevealItem>
          ))}
        </ol>
      </div>
    </section>
  );
}
