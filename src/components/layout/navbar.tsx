"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mail, Menu, X } from "lucide-react";
import { LogoMark } from "@/components/icons/brand-icons";
import { navItems } from "@/data/navigation";
import { mailto, profile } from "@/data/profile";
import { ui } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/locale-provider";
import { locales } from "@/i18n/types";
import { cn } from "@/lib/cn";
import { useActiveSection } from "./use-active-section";

const sectionIds = navItems.map((item) => item.id);

function LanguageSwitch({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLocale();
  return (
    <div
      role="group"
      aria-label={t(ui.nav.switchLanguage)}
      className={cn("flex items-center rounded-lg border border-line bg-white p-0.5 text-[11px] font-bold", className)}
    >
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
          className={cn(
            "rounded-md px-2 py-1 uppercase transition-colors",
            locale === l ? "bg-ink text-white" : "text-muted hover:text-ink",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function Navbar() {
  const { t } = useLocale();
  const active = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-line/80 bg-white/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="container-shell flex h-16 items-center justify-between gap-6">
        <a href="#beranda" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <LogoMark className="text-primary" size={26} />
          <span className="text-[15px] font-extrabold tracking-tight text-ink">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  className={cn(
                    "py-5 text-[13px] font-semibold transition-colors",
                    isActive ? "text-primary" : "text-ink hover:text-primary",
                  )}
                >
                  {t(item.label)}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-[11px] h-0.5 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitch />
          <a
            href={mailto}
            className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-primary"
          >
            <Mail className="size-4" />
            {t(ui.nav.contact)}
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitch />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={t(open ? ui.nav.closeMenu : ui.nav.openMenu)}
            className="grid size-9 place-items-center rounded-lg border border-line bg-white text-ink"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden md:hidden"
          >
            <ul className="container-shell flex flex-col gap-1 pb-4">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-lg px-3 py-2.5 text-sm font-semibold",
                      active === item.id ? "bg-soft text-primary" : "text-ink",
                    )}
                  >
                    {t(item.label)}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={mailto}
                  className="flex items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-white"
                >
                  <Mail className="size-4" />
                  {t(ui.nav.contact)}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
