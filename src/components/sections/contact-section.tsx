"use client";

import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";
import { Reveal } from "@/components/ui/reveal";
import { mailto, profile } from "@/data/profile";
import { ui } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/locale-provider";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: mailto,
    icon: <Mail className="size-6" strokeWidth={1.8} />,
  },
  {
    label: "LinkedIn",
    value: profile.socials.linkedin.label,
    href: profile.socials.linkedin.url,
    icon: <LinkedinIcon size={22} />,
  },
  {
    label: "GitHub",
    value: profile.socials.github.label,
    href: profile.socials.github.url,
    icon: <GithubIcon size={24} />,
  },
];

export function ContactSection() {
  const { t } = useLocale();
  return (
    <section id="kontak" className="relative overflow-hidden pt-14 lg:pt-20">
      {/* Lengkung biru lembut di kanan atas */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-10 h-[360px] w-[760px] rounded-[50%] bg-gradient-to-b from-primary/10 via-primary/5 to-transparent blur-2xl"
      />
      <div aria-hidden className="bg-waves pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

      <div className="container-shell relative">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="flex flex-wrap items-center gap-3 text-[44px] font-extrabold leading-none tracking-[-0.03em] text-ink sm:text-[56px]">
              {t(ui.contact.titleLead)}
              <span className="rounded-xl bg-ink px-3 pb-2 pt-1 text-white">{t(ui.contact.titleBox)}</span>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">
              {t(ui.contact.descriptionLine1)}
              <br />
              {t(ui.contact.descriptionLine2)}
            </p>
          </div>
          <a
            href={mailto}
            className="group inline-flex items-center gap-3 self-start rounded-lg bg-ink px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-ink/20 transition-colors hover:bg-primary md:mr-6 md:self-center"
          >
            <Mail className="size-4" />
            {t(ui.nav.contact)}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-12 grid gap-6 pb-10 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
            {channels.map((c) => (
              <li key={c.label} className="sm:px-6 sm:first:pl-0">
                <a
                  href={c.href}
                  target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="group flex items-center gap-4"
                >
                  <span className="text-ink transition-colors group-hover:text-primary">{c.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-ink">{c.label}</span>
                    <span className="block truncate text-xs text-muted transition-colors group-hover:text-primary">
                      {c.value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
