"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ArrowSquare, SectionHeader } from "@/components/ui/primitives";
import { RevealItem } from "@/components/ui/reveal";
import { notes } from "@/data/notes";
import { ui } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/locale-provider";

export function NotesSection() {
  const { t } = useLocale();
  return (
    <section id="catatan" className="container-shell py-10 lg:py-12">
      <SectionHeader
        eyebrow={ui.notes.eyebrow}
        title={ui.notes.title}
        highlight={ui.notes.highlight}
        description={ui.notes.description}
        aside={
          <a
            href="#catatan"
            onClick={(e) => e.preventDefault()}
            className="group inline-flex items-center gap-2 text-[13px] font-bold text-ink transition-colors hover:text-primary sm:pb-6"
          >
            {t(ui.notes.viewAll)}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        }
      />

      <ul className="mt-6 space-y-4">
        {notes.map((note, i) => (
          <RevealItem
            key={note.title.id}
            delay={i * 0.06}
            className="group grid grid-cols-[1fr_auto] items-center gap-4 sm:grid-cols-[200px_1fr_auto] sm:gap-6"
          >
              <div className="relative col-span-2 aspect-[16/8] overflow-hidden rounded-xl bg-chip sm:col-span-1 sm:aspect-[16/9]">
                <Image
                  src={note.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 200px, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div>
                <p className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-muted">
                  <span>{t(note.date)}</span>
                  <span aria-hidden className="size-1 rounded-full bg-muted/60" />
                  <span>{t(note.category)}</span>
                </p>
                <h3 className="mt-1.5 text-[16px] font-extrabold leading-snug text-ink transition-colors group-hover:text-primary">
                  {t(note.title)}
                </h3>
                <p className="mt-1.5 max-w-[560px] text-[12.5px] leading-relaxed text-muted">{t(note.excerpt)}</p>
              </div>
              <ArrowSquare label={`${t(ui.notes.open)}: ${t(note.title)}`} href={note.href} />
          </RevealItem>
        ))}
      </ul>
    </section>
  );
}
