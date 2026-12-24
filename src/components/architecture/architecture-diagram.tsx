"use client";

import { Fragment } from "react";
import { motion } from "motion/react";
import { Cloud, Ellipsis, Plug, Settings, Users } from "lucide-react";
import {
  capabilities,
  channels,
  infrastructure,
  integrations,
  layers,
  type Layer,
  type LayerId,
} from "@/data/architecture";
import { ui } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/locale-provider";
import type { Localized } from "@/i18n/types";
import { cn } from "@/lib/cn";
import { FlowArrowBoth, FlowArrowDown } from "./flow-arrows";
import { dataTileIcons, diagramIcons, layerIcons } from "./icon-map";
import { toneStyles } from "./tones";

const ease = [0.22, 1, 0.36, 1] as const;

function Pill({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-[11px] font-bold text-white shadow-md shadow-primary/30">
      {icon}
      {children}
    </span>
  );
}

function SideCard({
  title,
  icon,
  items,
  extra,
}: {
  title: string;
  icon: React.ReactNode;
  items: readonly { icon: string; label: string | Localized }[];
  extra?: React.ReactNode;
}) {
  const { t } = useLocale();
  return (
    <div className="card relative z-10 flex flex-col items-center gap-2 px-2 py-3 text-center">
      <span className="text-primary">{icon}</span>
      <p className="text-[10px] font-bold leading-tight text-ink">{title}</p>
      <ul className="mt-1 flex w-full flex-col gap-1.5">
        {items.map((item) => {
          const Icon = diagramIcons[item.icon];
          return (
            <li
              key={item.icon}
              className="flex items-center gap-1.5 rounded-md border border-line bg-white px-1.5 py-1.5 text-left text-[9px] font-semibold leading-tight text-ink-soft"
            >
              <Icon size={12} className="size-3 shrink-0 text-primary" />
              {t(item.label)}
            </li>
          );
        })}
        {extra}
      </ul>
    </div>
  );
}

function LayerRow({ layer, active }: { layer: Layer; active: boolean }) {
  const tone = toneStyles[layer.tone];
  const Icon = layerIcons[layer.id].diagram;
  const solid = layer.tone === "solid";

  return (
    <motion.div
      animate={{ scale: active ? 1.02 : 1, opacity: active ? 1 : 0.86 }}
      transition={{ duration: 0.4, ease }}
      className={cn(
        "relative flex flex-col gap-2 rounded-xl border p-2.5 transition-shadow duration-300 sm:flex-row sm:items-center sm:gap-3",
        tone.row,
        active && tone.activeRing,
      )}
    >
      <div className="flex shrink-0 items-center gap-2 sm:w-[128px]">
        <Icon className={cn("size-5 shrink-0", tone.icon)} strokeWidth={1.8} />
        <span className={cn("text-[11px] font-bold leading-tight", solid ? "text-white" : "text-ink")}>
          {layer.title}
        </span>
      </div>

      {solid ? (
        <div className="grid flex-1 grid-cols-4 gap-1.5 rounded-lg bg-white p-1.5">
          {layer.chips.map((chip) => {
            const TileIcon = dataTileIcons[chip];
            return (
              <div key={chip} className="flex flex-col items-center gap-1 rounded-md px-1 py-1.5 text-center">
                <TileIcon size={22} className="size-[22px] text-primary" />
                <span className="text-[8.5px] font-semibold leading-tight text-ink">{chip}</span>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-1 flex-wrap justify-center gap-1.5">
          {layer.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-md border border-line bg-white px-2 py-1 text-[9.5px] font-semibold text-ink-soft shadow-[0_1px_0_rgb(13_19_51/0.03)]"
            >
              {chip}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export function ArchitectureDiagram({ activeLayer }: { activeLayer: LayerId }) {
  const { t } = useLocale();

  return (
    <div className="relative mx-auto w-full max-w-[640px]">
      {/* Pengguna & kanal akses */}
      <div className="flex flex-col items-center">
        <Pill icon={<Users className="size-3.5" />}>{t(ui.architecture.users)}</Pill>
        <div className="card -mt-3 grid w-full max-w-[400px] grid-cols-4 gap-2 px-3 pb-3 pt-6">
          {channels.map((channel, i) => {
            const Icon = diagramIcons[channel.icon];
            return (
              <motion.div
                key={channel.label}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                className="flex flex-col items-center gap-1 rounded-lg border border-line bg-white py-2 text-center transition-colors hover:border-primary/40 hover:bg-soft"
              >
                <Icon size={18} className="size-[18px] text-primary" strokeWidth={1.8} />
                <span className="text-[9px] font-bold text-ink">{channel.label}</span>
              </motion.div>
            );
          })}
        </div>
        <div className="grid w-full max-w-[400px] grid-cols-4 px-3">
          {channels.map((c) => (
            <FlowArrowDown key={c.label} className="mx-auto" height={20} />
          ))}
        </div>
      </div>

      {/* Baris tengah: integrasi | layer | kapabilitas */}
      <div className="relative mt-1 grid grid-cols-2 gap-3 md:grid-cols-[100px_22px_1fr_22px_100px] md:items-center md:gap-0">
        {/* Garis U yang menghubungkan sisi kiri & kanan ke infrastruktur */}
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-[34px] left-[50px] right-[50px] top-1/2 hidden rounded-b-[36px] border-x-2 border-b-2 border-primary/25 md:block"
        />

        <div className="order-2 md:order-none">
          <SideCard
            title={t(ui.architecture.integrations)}
            icon={<Plug className="size-5" strokeWidth={1.8} />}
            items={integrations}
            extra={
              <li className="flex justify-center rounded-md border border-line bg-white py-1 text-primary">
                <Ellipsis className="size-3.5" />
              </li>
            }
          />
        </div>
        <FlowArrowBoth className="mx-auto hidden md:block" />

        <div className="relative z-10 order-1 col-span-2 rounded-2xl border border-primary/15 bg-white/70 p-2.5 shadow-[0_10px_40px_-20px_rgb(47_60_242/0.35)] backdrop-blur-sm md:order-none md:col-span-1">
          {layers.map((layer, i) => (
            <Fragment key={layer.id}>
              {i > 0 && <FlowArrowDown className="mx-auto my-0.5 block" height={14} />}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.5, ease }}
              >
                <LayerRow layer={layer} active={activeLayer === layer.id} />
              </motion.div>
            </Fragment>
          ))}
        </div>

        <FlowArrowBoth className="mx-auto hidden md:block" />
        <div className="order-3 md:order-none">
          <SideCard
            title={t(ui.architecture.capabilities)}
            icon={<Settings className="size-5" strokeWidth={1.8} />}
            items={capabilities}
          />
        </div>
      </div>

      {/* Infrastruktur & platform */}
      <div className="mt-5 flex flex-col items-center md:mt-6">
        <Pill icon={<Cloud className="size-3.5" />}>{t(ui.architecture.infrastructure)}</Pill>
        <div className="card -mt-3 grid w-full max-w-[420px] grid-cols-5 divide-x divide-line px-2 pb-3 pt-6">
          {infrastructure.map((item) => {
            const Icon = diagramIcons[item.icon];
            return (
              <div key={item.label} className="flex flex-col items-center gap-1.5 text-center">
                <Icon size={22} className="size-[22px] text-ink" strokeWidth={1.8} />
                <span className="text-[9.5px] font-bold text-ink">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
