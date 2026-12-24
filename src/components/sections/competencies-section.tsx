"use client";

import { Cloud, CodeXml, Database, Layers, Monitor, ShieldCheck, type LucideIcon } from "lucide-react";
import { TechIcon } from "@/components/icons/tech-icons";
import { Chip, SectionHeader } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { competencies, type CompetencyIcon } from "@/data/competencies";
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

export function CompetenciesSection() {
  const { t } = useLocale();
  return (
    <section id="karya" className="container-shell py-10 lg:py-12">
      <SectionHeader
        eyebrow={ui.competencies.eyebrow}
        title={ui.competencies.title}
        highlight={ui.competencies.highlight}
        description={ui.competencies.description}
      />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {competencies.map((item, i) => {
          const Icon = icons[item.icon];
          return (
            <Reveal key={item.title} delay={i * 0.06}>
              <article className="card group flex h-full gap-5 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] sm:p-6">
                <Icon className="mt-0.5 size-7 shrink-0 text-primary transition-transform duration-300 group-hover:scale-110" strokeWidth={1.8} />
                <div className="min-w-0">
                  <h3 className="text-[15px] font-extrabold text-ink">{item.title}</h3>
                  <p className="mt-1 max-w-[300px] text-[12.5px] leading-relaxed text-muted">{t(item.description)}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tools.map((tool) => (
                      <Chip key={tool} className="gap-1.5 px-2.5">
                        <TechIcon name={tool} />
                        {tool}
                      </Chip>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
