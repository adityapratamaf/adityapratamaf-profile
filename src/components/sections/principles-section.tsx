"use client";

import { CodeXml, Database, Layers, Target, type LucideIcon } from "lucide-react";
import { SectionHeader } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { principles, type PrincipleIcon } from "@/data/principles";
import { ui } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/locale-provider";

const icons: Record<PrincipleIcon, LucideIcon> = {
  layers: Layers,
  target: Target,
  database: Database,
  code: CodeXml,
};

export function PrinciplesSection() {
  const { t } = useLocale();
  return (
    <section className="container-shell py-10 lg:py-12">
      <SectionHeader
        eyebrow={ui.principles.eyebrow}
        title={ui.principles.title}
        description={ui.principles.description}
      />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((item, i) => {
          const Icon = icons[item.icon];
          return (
            <Reveal key={item.title.id} delay={i * 0.06}>
              <article className="card group h-full p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
                <span className="grid size-9 place-items-center rounded-lg bg-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon className="size-[18px]" strokeWidth={2} />
                </span>
                <h3 className="mt-4 text-[14px] font-extrabold leading-snug text-ink">{t(item.title)}</h3>
                <p className="mt-2 text-[12px] leading-relaxed text-muted">{t(item.description)}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
