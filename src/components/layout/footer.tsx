"use client";

import { Heart, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, LogoMark, YoutubeIcon } from "@/components/icons/brand-icons";
import { mailto, profile } from "@/data/profile";
import { ui } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/locale-provider";

const socials = [
  { label: "GitHub", href: profile.socials.github.url, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.socials.linkedin.url, Icon: LinkedinIcon },
  { label: "YouTube", href: profile.socials.youtube.url, Icon: YoutubeIcon },
];

export function Footer() {
  const { t } = useLocale();
  return (
    <footer className="container-shell pb-10">
      <div className="flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <LogoMark className="text-primary" size={30} />
          <div>
            <p className="text-sm font-extrabold text-ink">{profile.name}</p>
            <p className="text-xs text-muted">{profile.role}</p>
          </div>
        </div>
        <ul className="flex items-center gap-5 text-ink">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="transition-colors hover:text-primary"
              >
                <Icon size={18} />
              </a>
            </li>
          ))}
          <li>
            <a href={mailto} aria-label="Email" className="transition-colors hover:text-primary">
              <Mail className="size-[19px]" />
            </a>
          </li>
        </ul>
      </div>
      <div className="mt-8 flex flex-col gap-2 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {profile.year} {profile.name}. {t(ui.footer.rights)}
        </p>
        <p className="flex items-center gap-1.5">
          {t(ui.footer.builtWith)} Next.js <span aria-hidden="true">·</span> Tailwind CSS
          <Heart className="size-3.5 fill-red-500 text-red-500" />
        </p>
      </div>
    </footer>
  );
}
