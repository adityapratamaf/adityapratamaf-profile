"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "./social-icons";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
});

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden px-6 pt-16"
    >
      {/* Latar grid halus */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-5xl">
        {profile.available && (
          <motion.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to opportunities
          </motion.div>
        )}

        <motion.p {...fadeUp(0.1)} className="mt-8 font-mono text-sm text-primary">
          Hi, my name is
        </motion.p>
        <motion.p
          {...fadeUp(0.15)}
          className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl"
        >
          {profile.name}
        </motion.p>

        <motion.h1
          {...fadeUp(0.25)}
          className="mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl"
        >
          {profile.headline.first}
          <span className="text-gradient block">
            {profile.headline.second}
          </span>
        </motion.h1>

        <motion.p {...fadeUp(0.35)} className="mt-6 max-w-xl text-lg leading-8 text-muted">
          {profile.intro}
        </motion.p>

        <motion.div
          {...fadeUp(0.4)}
          className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted"
        >
          <span className="font-medium text-foreground">{profile.role}</span>
          <span className="inline-flex items-center gap-1">
            <MapPin size={14} /> {profile.location}
          </span>
        </motion.div>

        <motion.div {...fadeUp(0.5)} className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-medium text-white transition hover:opacity-90"
          >
            View my work <ArrowUpRight size={18} />
          </a>
          {profile.resumeUrl ? (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 font-medium transition hover:border-primary hover:text-primary"
            >
              <Download size={18} /> Resume
            </a>
          ) : (
            <a
              href="#contact"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 font-medium transition hover:border-primary hover:text-primary"
            >
              <Mail size={18} /> Contact me
            </a>
          )}

          <div className="flex items-center gap-1">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full p-3 text-muted transition hover:text-primary"
            >
              <GithubIcon />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full p-3 text-muted transition hover:text-primary"
            >
              <LinkedinIcon />
            </a>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce text-muted hover:text-primary sm:block"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
