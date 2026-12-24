"use client";

import { motion } from "motion/react";
import {
  ChartColumnIncreasing,
  CircleCheck,
  CloudUpload,
  CodeXml,
  FlaskConical,
  Layers,
  Play,
  RefreshCw,
  Search,
  Target,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import {
  workflowLabels,
  workflowSteps,
  workValues,
  type FlowIcon,
  type WorkflowStep,
} from "@/data/principles";
import { ui } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/locale-provider";
import { cn } from "@/lib/cn";

const icons: Record<FlowIcon, LucideIcon> = {
  search: Search,
  layers: Layers,
  code: CodeXml,
  flask: FlaskConical,
  cloud: CloudUpload,
  chart: ChartColumnIncreasing,
  refresh: RefreshCw,
  target: Target,
  users: Users,
  zap: Zap,
};

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Geometri jalur (desktop ≥ xl, panggung selebar 1152px)              */
/* ------------------------------------------------------------------ */

const STAGE_W = 1152;
const STAGE_H = 600;
const START = { x: 80, y: 360 };
const END = { x: 1062, y: 272 };
const LOOP_Y = 560;
const LOOP_RIGHT_X = 1030;

type Point = { x: number; y: number };

/** Posisi node: tersebar rata, naik-turun bergantian dengan tren menanjak. */
function nodePoints(count: number): Point[] {
  const x0 = 175;
  const x1 = 950;
  const step = count > 1 ? (x1 - x0) / (count - 1) : 0;
  return Array.from({ length: count }, (_, i) => ({
    x: x0 + step * i,
    y: START.y - 40 - i * 8 + (i % 2 === 0 ? -25 : 25),
  }));
}

/** Kurva halus (Catmull-Rom → Bézier) melewati semua titik. */
function smoothPath(points: Point[], offsetY = 0) {
  const p = points.map((pt) => ({ x: pt.x, y: pt.y + offsetY }));
  let d = `M ${p[0].x} ${p[0].y}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

/** Kepala panah di ujung jalur, searah segmen terakhir. */
function arrowHead(from: Point, to: Point) {
  const len = Math.hypot(to.x - from.x, to.y - from.y);
  const dx = (to.x - from.x) / len;
  const dy = (to.y - from.y) / len;
  const tip = { x: to.x + dx * 30, y: to.y + dy * 30 };
  const base = { x: to.x - dx * 4, y: to.y - dy * 4 };
  const half = 24;
  return `M ${tip.x} ${tip.y} L ${base.x - dy * half} ${base.y + dx * half} L ${base.x + dy * half} ${base.y - dx * half} Z`;
}

/* ------------------------------------------------------------------ */
/* Komponen kecil                                                      */
/* ------------------------------------------------------------------ */

/** Ubin putih isometrik (efek 3D lewat CSS) dengan ikon di atasnya. */
function NodeTile({ icon, small = false }: { icon: FlowIcon; small?: boolean }) {
  const Icon = icons[icon];
  const size = small ? "size-[40px] rounded-[10px]" : "size-[62px] rounded-[15px]";
  return (
    <span className="relative grid place-items-center transition-[translate] duration-300 group-hover:-translate-y-1.5">
      {/* Ketebalan ubin */}
      <span
        aria-hidden
        className={cn("absolute bg-[#c3d5f8] [transform:translateY(6px)_rotateX(55deg)_rotateZ(45deg)]", size)}
      />
      {/* Permukaan ubin */}
      <span
        aria-hidden
        className={cn(
          "absolute border border-[#dde8fc] bg-white shadow-[0_10px_24px_-8px_rgb(37_99_235/0.45)] transition-colors duration-300 group-hover:border-primary/40 [transform:rotateX(55deg)_rotateZ(45deg)]",
          size,
        )}
      />
      <Icon
        className={cn("relative -translate-y-0.5 text-primary", small ? "size-5" : "size-7")}
        strokeWidth={2}
      />
    </span>
  );
}

function StepCard({
  step,
  number,
  highlight,
  className,
}: {
  step: WorkflowStep;
  number: number;
  highlight: boolean;
  className?: string;
}) {
  const { t } = useLocale();
  return (
    <article
      className={cn(
        "rounded-2xl border p-4 transition-all duration-300 group-hover:-translate-y-1",
        highlight
          ? "border-primary-strong bg-gradient-to-br from-primary to-primary-strong text-white shadow-[0_18px_40px_-16px_rgb(37_99_235/0.7)]"
          : "border-line bg-white shadow-[var(--shadow-card)] group-hover:shadow-[var(--shadow-card-hover)]",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "shrink-0 rounded-lg px-2 py-0.5 text-[15px] font-extrabold",
            highlight ? "bg-white text-primary" : "bg-soft text-primary",
          )}
        >
          {String(number).padStart(2, "0")}
        </span>
        <h3 className={cn("pt-0.5 text-[15.5px] font-extrabold leading-tight", highlight ? "text-white" : "text-ink")}>
          {t(step.title)}
        </h3>
      </div>
      <p className={cn("mt-2 text-[12.5px] leading-relaxed", highlight ? "text-white/90" : "text-ink-soft/80")}>
        {t(step.description)}
      </p>
    </article>
  );
}

function StartPill({ className }: { className?: string }) {
  const { t } = useLocale();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-xl border border-primary/30 bg-white px-3 py-1.5 text-[13px] font-extrabold text-ink shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <span className="grid size-5 place-items-center rounded-full bg-primary">
        <Play className="ml-px size-2.5 fill-white text-white" strokeWidth={2} />
      </span>
      {t(workflowLabels.start)}
    </span>
  );
}

function ImpactPill({ className }: { className?: string }) {
  const { t } = useLocale();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-xl bg-ink px-3.5 py-2 text-[14px] font-extrabold text-white shadow-lg shadow-ink/25",
        className,
      )}
    >
      <CircleCheck className="size-5 fill-white text-ink" strokeWidth={2.4} />
      {t(workflowLabels.impact)}
    </span>
  );
}

function LoopPill({ className }: { className?: string }) {
  const { t } = useLocale();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 whitespace-nowrap rounded-2xl bg-primary px-6 py-2.5 text-[14px] font-extrabold text-white shadow-lg shadow-primary/30",
        className,
      )}
    >
      <RefreshCw className="size-5 animate-[spin_6s_linear_infinite]" strokeWidth={2.4} />
      {t(workflowLabels.loop)}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop: jalur gelombang                                            */
/* ------------------------------------------------------------------ */

function WorkflowRoad() {
  const nodes = nodePoints(workflowSteps.length);
  const roadPoints = [START, ...nodes, END];
  const road = smoothPath(roadPoints);
  const hill = `${smoothPath(roadPoints, -70)} L ${STAGE_W} ${STAGE_H} L 0 ${STAGE_H} Z`;
  const head = arrowHead(nodes[nodes.length - 1], END);
  const loop = `M ${LOOP_RIGHT_X} ${END.y + 50} V ${LOOP_Y - 40} Q ${LOOP_RIGHT_X} ${LOOP_Y} ${LOOP_RIGHT_X - 40} ${LOOP_Y} H ${START.x + 40} Q ${START.x} ${LOOP_Y} ${START.x} ${LOOP_Y - 40} V ${START.y + 50}`;
  const lastIndex = workflowSteps.length - 1;

  return (
    <div className="relative mx-auto mt-2.5 hidden xl:block" style={{ width: STAGE_W, height: STAGE_H }}>
      <svg
        aria-hidden
        className="absolute inset-0 overflow-visible"
        width={STAGE_W}
        height={STAGE_H}
        viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
        fill="none"
      >
        <defs>
          <linearGradient id="wf-road" x1={START.x} y1="0" x2={END.x} y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#7fb2fb" />
            <stop offset="0.5" stopColor="#2563eb" />
            <stop offset="1" stopColor="#1d4ed8" />
          </linearGradient>
          <linearGradient id="wf-hill" x1="0" y1="180" x2="0" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#e3edff" />
            <stop offset="1" stopColor="#e3edff" stopOpacity="0" />
          </linearGradient>
          <filter id="wf-blur" x="-10%" y="-50%" width="120%" height="200%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        {/* Latar "bukit" lembut di belakang jalur */}
        <path d={hill} fill="url(#wf-hill)" />

        {/* Siklus peningkatan: kembali dari ujung ke titik start */}
        <motion.path
          d={loop}
          stroke="#2563eb"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 1.8, ease: "easeInOut" }}
        />
        <motion.path
          d={`M ${START.x} ${START.y + 38} L ${START.x - 8} ${START.y + 52} L ${START.x + 8} ${START.y + 52} Z`}
          fill="#2563eb"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 3.1 }}
        />

        {/* Jalur utama */}
        <motion.path
          d={road}
          stroke="#2563eb"
          strokeOpacity="0.22"
          strokeWidth="44"
          strokeLinecap="round"
          filter="url(#wf-blur)"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease }}
        />
        <motion.path
          d={road}
          stroke="url(#wf-road)"
          strokeWidth="28"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease }}
        />
        <motion.path
          d={road}
          stroke="#fff"
          strokeOpacity="0.85"
          strokeWidth="2"
          strokeDasharray="8 8"
          className="animate-dash"
          style={{ animationDirection: "reverse" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.4, duration: 0.6 }}
        />
        <motion.path
          d={head}
          fill="#2563eb"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.45, duration: 0.3 }}
        />
        <circle cx={START.x} cy={START.y} r="5" fill="#fff" stroke="#bfd4fb" strokeWidth="2" />
      </svg>

      {/* Label Start, Impact & siklus */}
      <div className="absolute" style={{ left: START.x - 64, top: START.y - 62 }}>
        <StartPill />
      </div>
      <motion.div
        className="absolute"
        style={{ left: END.x - 14, top: END.y - 70 }}
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 1.6, duration: 0.5, ease }}
      >
        <ImpactPill />
      </motion.div>
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: (START.x + LOOP_RIGHT_X) / 2, top: LOOP_Y }}
      >
        <LoopPill />
      </div>

      {/* Langkah: node, garis penghubung, kartu */}
      {workflowSteps.map((step, i) => {
        const node = nodes[i];
        const above = i % 2 === 0;
        const highlight = i === lastIndex;
        const width = highlight ? 270 : 218;
        // Kartu terakhir digeser sedikit ke kanan agar tidak bertabrakan dengan kartu sebelumnya.
        const shift = highlight ? 34 : 0;
        const lineStart = above ? node.y - 62 : node.y + 30;
        const lineEnd = above ? node.y - 30 : node.y + 58;
        const delay = 0.25 + i * 0.17;

        return (
          <div key={step.title.id} className="group contents">
            <motion.div
              className="absolute"
              style={{ left: node.x + shift - width / 2, width, ...(above ? { bottom: STAGE_H - lineStart } : { top: lineEnd }) }}
              initial={{ opacity: 0, y: above ? -12 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: delay + 0.15, duration: 0.5, ease }}
            >
              <StepCard step={step} number={i + 1} highlight={highlight} />
            </motion.div>

            <span
              aria-hidden
              className="absolute w-0.5 -translate-x-1/2 bg-primary"
              style={{ left: node.x, top: lineStart, height: lineEnd - lineStart }}
            />
            <span
              aria-hidden
              className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-4 ring-primary/15"
              style={{ left: node.x, top: above ? lineStart : lineEnd }}
            />

            <motion.div
              className="absolute grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center"
              style={{ left: node.x, top: node.y }}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay, duration: 0.45, ease }}
            >
              <NodeTile icon={step.icon} />
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile & tablet: timeline vertikal                                  */
/* ------------------------------------------------------------------ */

function WorkflowTimeline() {
  const lastIndex = workflowSteps.length - 1;
  return (
    <div className="mt-8 xl:hidden">
      <StartPill />
      <ol className="relative mt-4">
        {/* Jalur vertikal */}
        <span
          aria-hidden
          className="absolute bottom-6 left-[26px] top-0 w-3 rounded-full bg-gradient-to-b from-primary-light to-primary-strong shadow-[0_0_24px_rgb(37_99_235/0.35)]"
        >
          <span className="absolute inset-y-2 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-white/80" />
        </span>
        {workflowSteps.map((step, i) => (
          <Reveal
            key={step.title.id}
            delay={i * 0.05}
            className="group relative grid grid-cols-[64px_1fr] items-center gap-3 pb-4"
          >
            <span className="grid size-16 place-items-center">
              <NodeTile icon={step.icon} small />
            </span>
            <StepCard step={step} number={i + 1} highlight={i === lastIndex} />
          </Reveal>
        ))}
      </ol>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <ImpactPill />
      </div>
      <div className="mt-6 flex justify-center">
        <LoopPill className="whitespace-normal px-4 text-center text-[13px]" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function PrinciplesSection() {
  const { t } = useLocale();

  return (
    <section className="container-shell section-y">
      <SectionHeader
        eyebrow={ui.principles.eyebrow}
        title={ui.principles.title}
        highlight={ui.principles.highlight}
        description={ui.principles.description}
      />

      <WorkflowRoad />
      <WorkflowTimeline />

      {/* Nilai kerja */}
      <Reveal delay={0.1} className="card mt-8 grid gap-5 p-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 xl:mt-3">
        {workValues.map((value, i) => {
          const Icon = icons[value.icon];
          return (
            <div
              key={value.title.id}
              className={cn(
                "group flex items-center gap-4 lg:px-5",
                i > 0 && "lg:border-l lg:border-line",
                i === 0 && "lg:pl-0",
              )}
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                <Icon className="size-6" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <h3 className="text-[14.5px] font-extrabold text-ink">{t(value.title)}</h3>
                <p className="mt-0.5 text-[12px] leading-relaxed text-muted">{t(value.description)}</p>
              </div>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
