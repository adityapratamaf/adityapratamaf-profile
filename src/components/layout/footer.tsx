"use client";

import Image from "next/image";
import { Mail } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon, LogoMark } from "@/components/icons/brand-icons";
import { mailto, profile } from "@/data/profile";
import { ui } from "@/i18n/dictionary";
import { useLocale } from "@/i18n/locale-provider";
import mediaineLogo from "../../../public/logo/mediaine.png";

const socials = [
  { label: "GitHub", href: profile.socials.github.url, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.socials.linkedin.url, Icon: LinkedinIcon },
  { label: "Instagram", href: profile.socials.instagram.url, Icon: InstagramIcon },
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
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {t(ui.footer.partnership)}
          <Image src={mediaineLogo} alt="Mediaine" className="h-4 w-auto" />
        </p>
      </div>
    </footer>
  );
}
