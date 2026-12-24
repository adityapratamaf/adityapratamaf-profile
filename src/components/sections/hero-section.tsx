"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
} from "lucide-react";
import { motion } from "motion/react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="container-shell section-spacing"
    >
      <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-emerald-700">
              Available for Opportunities
            </span>
          </div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Hello, I'm Aditya Febriono
          </p>

          <h1 className="max-w-3xl text-5xl font-bold leading-[1.12] tracking-tight md:text-6xl xl:text-7xl">
            Building Digital Solutions
            <span className="text-gradient block">
              That Make an Impact.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-500 md:text-lg">
            Software Engineer focused on building scalable
            applications, designing system architectures,
            and delivering impactful digital solutions.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Explore My Work
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-semibold text-slate-700 transition hover:border-primary hover:text-primary"
            >
              Get in Touch
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-5">
            <Link
              href="https://github.com/"
              target="_blank"
              aria-label="GitHub"
              className="text-slate-400 transition hover:text-primary"
            >
            </Link>

            <Link
              href="https://linkedin.com/"
              target="_blank"
              aria-label="LinkedIn"
              className="text-slate-400 transition hover:text-primary"
            >
            </Link>

            <Link
              href="mailto:hello@example.com"
              aria-label="Email"
              className="text-slate-400 transition hover:text-primary"
            >
              <Mail size={21} />
            </Link>
          </div>
        </motion.div>

        {/* Profile Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-indigo-100 blur-3xl" />
          <div className="absolute -bottom-5 -left-5 h-40 w-40 rounded-full bg-blue-100 blur-3xl" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-slate-100 bg-gradient-to-br from-indigo-100 via-white to-blue-100 p-8">
            <div className="flex h-full flex-col justify-between">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                Software Engineer
              </span>

              <div>
                <p className="text-4xl font-bold tracking-tight text-slate-900">
                  ADITYA
                </p>
                <p className="text-4xl font-bold tracking-tight text-primary">
                  FEBRIONO.
                </p>
                <p className="mt-4 text-sm text-slate-500">
                  Engineering ideas into digital solutions.
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-8 hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-xl shadow-indigo-100/50 sm:block">
            <p className="text-xs text-slate-400">
              Core Focus
            </p>
            <p className="mt-1 font-semibold text-slate-800">
              Software Architecture
            </p>
          </div>
        </motion.div>

      </div>

      <div className="mt-24 flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-widest text-slate-400">
        <ArrowDown size={15} />
        Scroll to explore
      </div>
    </section>
  );
}
