"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Layers, Mail, MapPin } from "lucide-react";
import { mailto, profile } from "@/data/profile";
import { ui } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/locale-provider";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Foto memudar di bawah (70%) dan di sisi kiri-kanan, supaya tepi bahu yang
 * terpotong batas gambar tidak terlihat sebagai garis vertikal.
 */
const photoMaskImage =
  "linear-gradient(to bottom, black 70%, transparent 100%), linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)";
const photoMask = {
  maskImage: photoMaskImage,
  WebkitMaskImage: photoMaskImage,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
} as const;

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  };
}

export function HeroSection() {
  const { t } = useLocale();

  const info = [
    {
      icon: <MapPin className="size-5 text-primary" strokeWidth={2} />,
      label: t(ui.hero.location),
      value: t(profile.location),
    },
    {
      icon: (
        <span className="relative grid size-5 place-items-center">
          <span className="absolute size-2.5 animate-ping rounded-full bg-success/50" />
          <span className="size-2.5 rounded-full bg-success" />
        </span>
      ),
      label: t(ui.hero.availability),
      value: t(profile.availability),
    },
    {
      icon: <Layers className="size-5 text-primary" strokeWidth={2} />,
      label: t(ui.hero.coreDomains),
      value: t(profile.coreDomains),
    },
  ];

  return (
    <section id="beranda" className="relative -mt-16 overflow-hidden pb-10 pt-16 lg:pb-12">
      <div aria-hidden className="bg-waves pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

      <div className="container-shell relative grid items-center gap-10 pt-8 lg:grid-cols-[1.3fr_1fr] lg:gap-4 lg:pt-4">
        <div>
          <motion.p
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 rounded-full bg-soft px-3 py-1.5 text-[11px] font-bold text-ink-soft"
          >
            <span className="size-2 rounded-full bg-primary" />
            {profile.role}
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-5 text-[34px] font-extrabold leading-[1.15] tracking-[-0.03em] text-ink sm:text-[44px] xl:text-[48px]"
          >
            {t(ui.hero.titleLine1)}
            <br />
            {t(ui.hero.titleLine2)} <span className="text-primary">{t(ui.hero.titleHighlight)}</span>
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="mt-5 max-w-[520px] text-[15px] leading-relaxed text-ink-soft/80">
            {t(profile.intro)}
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#portofolio"
              className="btn-primary group inline-flex items-center gap-3 rounded-lg px-5 py-3 text-[13px] font-semibold"
            >
              {t(ui.hero.viewPortfolio)}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={mailto}
              className="inline-flex items-center gap-2.5 rounded-lg border border-ink/15 bg-white px-5 py-3 text-[13px] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-[0_10px_24px_-14px_rgb(37_99_235/0.45)]"
            >
              <Mail className="size-4" />
              {t(ui.nav.contact)}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
          className="relative isolate mx-auto aspect-square w-full max-w-[440px] lg:mr-0"
        >
          <div aria-hidden className="absolute -right-16 top-1/4 -z-10 size-72 rounded-full bg-primary/15 blur-3xl" />
          {/* Latar biru miring */}
          {/* motion mengatur transform sendiri, jadi skew diletakkan di elemen dalam */}
          <motion.div
            aria-hidden
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[6%] top-[3%] h-[63%] w-[44%]"
          >
            {/* Berhenti sebelum area foto yang memudar (70%) agar seluruh kotak tertutup foto */}
            <div className="size-full -skew-x-[14deg] rounded-[26px] bg-gradient-to-br from-[#3b82f6] via-primary to-primary-strong shadow-[0_24px_48px_-20px_rgb(37_99_235/0.55)]" />
          </motion.div>
          {/* Foto cutout (PNG transparan) berwarna asli, memudar di bawah dan di kedua sisi */}
          <Image
            src={profile.images.hero}
            alt={profile.name}
            fill
            preload
            sizes="(min-width: 1024px) 440px, 90vw"
            className="object-cover object-[50%_20%] drop-shadow-[0_8px_24px_rgb(13_19_51/0.14)]"
            style={photoMask}
          />
        </motion.div>
      </div>

      <motion.ul
        {...fadeUp(0.35)}
        className="container-shell relative mt-8 grid gap-5 sm:grid-cols-3 lg:mt-2"
      >
        {info.map((item) => (
          <li key={item.label} className="flex items-start gap-3">
            <span className="mt-0.5 grid size-6 shrink-0 place-items-center">{item.icon}</span>
            <div>
              <p className="text-[13px] font-bold text-ink">{item.label}</p>
              <p className="mt-0.5 text-xs text-muted">{item.value}</p>
            </div>
          </li>
        ))}
      </motion.ul>
    </section>
  );
}
