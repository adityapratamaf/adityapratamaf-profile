"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { ArchitectureDiagram } from "@/components/architecture/architecture-diagram";
import { layerIcons } from "@/components/architecture/icon-map";
import { toneStyles } from "@/components/architecture/tones";
import { Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { architectureHighlights, layers, type LayerId } from "@/data/architecture";
import { ui } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/locale-provider";
import { cn } from "@/lib/cn";

const CYCLE_MS = 3200;

export function ArchitectureSection() {
  const { t } = useLocale();
  const [active, setActive] = useState<LayerId>("data");
  const [paused, setPaused] = useState(false);

  // Sorot layer bergantian; berhenti saat pengguna mengarahkan kursor ke kartu.
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((current) => {
        const index = layers.findIndex((l) => l.id === current);
        return layers[(index + 1) % layers.length].id;
      });
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section id="profil" className="container-shell py-12 lg:py-16">
      <div className="grid gap-10 xl:grid-cols-[200px_1fr_250px] xl:items-start xl:gap-8">
        <Reveal className="xl:pt-4">
          <Eyebrow>{t(ui.architecture.eyebrow)}</Eyebrow>
          <h2 className="mt-3 text-[28px] font-extrabold leading-[1.12] tracking-[-0.02em] text-ink">
            {t(ui.architecture.titleLine1)}
            <br />
            {t(ui.architecture.titleLine2)}
            <br />
            <span className="text-primary">{t(ui.architecture.titleHighlight)}</span>
          </h2>
          <p className="mt-4 max-w-md text-[13px] leading-relaxed text-muted">
            {t(ui.architecture.description)}
          </p>
          <ul className="mt-6 space-y-3">
            {architectureHighlights.map((item) => (
              <li key={item.id} className="flex items-center gap-2.5 text-xs font-bold text-ink">
                <CircleCheck className="size-5 fill-primary text-white" strokeWidth={2.2} />
                {t(item)}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <ArchitectureDiagram activeLayer={active} />
        </Reveal>

        <Reveal delay={0.2}>
          <ul
            className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1"
            onMouseLeave={() => setPaused(false)}
          >
            {layers.map((layer) => {
              const tone = toneStyles[layer.tone];
              const Icon = layerIcons[layer.id].card;
              const isActive = active === layer.id;
              return (
                <li key={layer.id}>
                  <button
                    type="button"
                    onMouseEnter={() => {
                      setPaused(true);
                      setActive(layer.id);
                    }}
                    onFocus={() => {
                      setPaused(true);
                      setActive(layer.id);
                    }}
                    onClick={() => setActive(layer.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "card flex w-full items-center gap-3 border-l-[3px] p-3.5 text-left transition-all duration-300",
                      isActive
                        ? cn(tone.cardActive, "-translate-x-0.5 shadow-[var(--shadow-card-hover)]")
                        : "border-l-transparent",
                    )}
                  >
                    <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl border", tone.badge)}>
                      <Icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12.5px] font-bold leading-snug text-ink">{layer.title}</span>
                      <span className="mt-0.5 block text-[10.5px] leading-snug text-muted">{layer.summary}</span>
                    </span>
                    <span
                      className={cn(
                        "grid size-6 shrink-0 place-items-center rounded-full border transition-colors",
                        isActive ? "border-primary bg-primary text-white" : "border-line text-ink",
                      )}
                    >
                      <ArrowRight className="size-3" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
