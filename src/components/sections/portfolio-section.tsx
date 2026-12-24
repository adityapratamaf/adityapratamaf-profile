"use client";

import { ArrowSquare, Chip, SectionHeader } from "@/components/ui/primitives";
import { RevealItem } from "@/components/ui/reveal";
import { projects } from "@/data/projects";
import { ui } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/locale-provider";

export function PortfolioSection() {
  const { t } = useLocale();
  return (
    <section id="portofolio" className="container-shell py-10 lg:py-12">
      <SectionHeader
        eyebrow={ui.portfolio.eyebrow}
        title={ui.portfolio.title}
        highlight={ui.portfolio.highlight}
        description={ui.portfolio.description}
        aside={
          <p className="text-[13px] font-bold text-ink sm:pb-6">
            {projects.length} {t(ui.portfolio.count)}
          </p>
        }
      />

      <ol className="mt-6 divide-y divide-line border-b border-line">
        {projects.map((project, i) => (
          <RevealItem
            key={project.title}
            delay={i * 0.05}
            className="group grid grid-cols-[40px_1fr_auto] items-center gap-x-4 gap-y-3 px-2 py-4 transition-colors hover:bg-white md:grid-cols-[56px_minmax(0,1fr)_minmax(0,1.25fr)_auto] md:gap-x-6"
          >
              <span className="self-start pt-1 text-[15px] font-extrabold text-primary md:self-center md:pt-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="max-w-[220px] text-[15px] font-extrabold leading-snug text-ink transition-colors group-hover:text-primary">
                  {project.title}
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <Chip key={tech}>{tech}</Chip>
                  ))}
                </div>
              </div>
              <p className="col-span-3 col-start-1 row-start-2 text-[12.5px] leading-relaxed text-ink-soft/80 md:col-span-1 md:col-start-auto md:row-start-auto">
                {t(project.description)}
              </p>
              <ArrowSquare
                label={`${t(ui.portfolio.open)}: ${project.title}`}
                href={project.href}
                className="col-start-3 row-start-1 md:col-start-auto md:row-start-auto"
              />
          </RevealItem>
        ))}
      </ol>
    </section>
  );
}
