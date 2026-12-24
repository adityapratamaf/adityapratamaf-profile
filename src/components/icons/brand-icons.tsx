import { siInstagram } from "simple-icons";
// lucide-react v1 tidak menyertakan ikon brand, jadi pakai SVG sendiri.
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 20, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
    ...props,
  };
}

export function LogoMark(props: IconProps) {
  return (
    <svg {...base({ size: 28, ...props })} viewBox="0 0 32 32" fill="none">
      <path d="M13.2 3h5.6L30 29h-6.3l-2.4-5.8H10.7L8.3 29H2L13.2 3Z" fill="currentColor" />
      <path d="M16 11.2 12.6 19h6.8L16 11.2Z" fill="var(--background)" />
      <path d="M2 29 13.2 3h2.2L5.6 29H2Z" fill="currentColor" opacity=".55" />
    </svg>
  );
}

export function GithubIcon(props: IconProps) {
  return (
    <svg {...base(props)} fill="currentColor">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

export function LinkedinIcon(props: IconProps) {
  return (
    <svg {...base(props)} fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg {...base(props)} fill="currentColor">
      <path d={siInstagram.path} />
    </svg>
  );
}

export function YoutubeIcon(props: IconProps) {
  return (
    <svg {...base(props)} fill="currentColor">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  );
}

export function DockerIcon(props: IconProps) {
  return (
    <svg {...base(props)} fill="#1D63ED">
      <path d="M13.98 11.08h2.12a.19.19 0 0 0 .19-.19V9.01a.19.19 0 0 0-.19-.19h-2.12a.19.19 0 0 0-.19.19v1.88c0 .1.08.19.19.19m-2.95-5.43h2.12a.19.19 0 0 0 .19-.19V3.58a.19.19 0 0 0-.19-.19h-2.12a.19.19 0 0 0-.19.19v1.88c0 .1.09.19.19.19m0 2.71h2.12a.19.19 0 0 0 .19-.19V6.29a.19.19 0 0 0-.19-.19h-2.12a.19.19 0 0 0-.19.19v1.88c0 .1.09.19.19.19m-2.93 0h2.12a.19.19 0 0 0 .19-.19V6.29a.19.19 0 0 0-.19-.19H8.1a.19.19 0 0 0-.19.19v1.88c0 .1.08.19.19.19m-2.96 0h2.12a.19.19 0 0 0 .19-.19V6.29a.19.19 0 0 0-.19-.19H5.14a.19.19 0 0 0-.19.19v1.88c0 .1.09.19.19.19m5.89 2.72h2.12a.19.19 0 0 0 .19-.19V9.01a.19.19 0 0 0-.19-.19h-2.12a.19.19 0 0 0-.19.19v1.88c0 .1.09.19.19.19m-2.93 0h2.12a.19.19 0 0 0 .19-.19V9.01a.19.19 0 0 0-.19-.19H8.1a.19.19 0 0 0-.19.19v1.88c0 .1.08.19.19.19m-2.96 0h2.12a.19.19 0 0 0 .19-.19V9.01a.19.19 0 0 0-.19-.19H5.14a.19.19 0 0 0-.19.19v1.88c0 .1.09.19.19.19m-2.92 0h2.12a.19.19 0 0 0 .19-.19V9.01a.19.19 0 0 0-.19-.19H2.22a.19.19 0 0 0-.19.19v1.88c0 .1.08.19.19.19m21.54-1.19c-.06-.05-.67-.51-1.95-.51-.34 0-.68.03-1.01.09-.25-1.7-1.65-2.53-1.72-2.57l-.34-.2-.23.33c-.28.44-.49.92-.61 1.43-.23.97-.09 1.88.4 2.66-.59.33-1.55.41-1.74.42H.75a.75.75 0 0 0-.75.75 11.35 11.35 0 0 0 .69 4.06c.55 1.43 1.36 2.48 2.41 3.12 1.18.72 3.1 1.13 5.27 1.13.98 0 1.96-.09 2.93-.27a12.25 12.25 0 0 0 3.82-1.39 10.5 10.5 0 0 0 2.61-2.14c1.25-1.42 2-3 2.55-4.4h.22c1.37 0 2.22-.55 2.68-1.01.31-.29.55-.65.71-1.05l.1-.29-.23-.17Z" />
    </svg>
  );
}

export function AzureIcon(props: IconProps) {
  return (
    <svg {...base(props)} viewBox="0 0 96 96">
      <defs>
        <linearGradient id="az-a" x1="58.97" y1="7.41" x2="26.08" y2="104.6" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#114a8b" />
          <stop offset="1" stopColor="#0669bc" />
        </linearGradient>
        <linearGradient id="az-c" x1="46.6" y1="10.4" x2="82.7" y2="106.6" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3ccbf4" />
          <stop offset="1" stopColor="#2892df" />
        </linearGradient>
      </defs>
      <path d="M33.34 6.54h26.04L32.35 86.64a4.15 4.15 0 0 1-3.94 2.82H8.15a4.14 4.14 0 0 1-3.93-5.47L29.4 9.36a4.15 4.15 0 0 1 3.94-2.82Z" fill="url(#az-a)" />
      <path d="M71.17 60.26H29.88a1.91 1.91 0 0 0-1.3 3.31l26.53 24.76a4.17 4.17 0 0 0 2.85 1.12h23.38Z" fill="#0078d4" />
      <path d="M66.6 9.36a4.14 4.14 0 0 0-3.93-2.82H33.65a4.15 4.15 0 0 1 3.93 2.82l25.18 74.62a4.15 4.15 0 0 1-3.93 5.48h29.02a4.15 4.15 0 0 0 3.93-5.48Z" fill="url(#az-c)" />
    </svg>
  );
}

export function AwsIcon(props: IconProps) {
  return (
    // viewBox dipotong rapat ke isi logo supaya tampil sebesar ikon lain.
    <svg {...base(props)} viewBox="3 3 26 18" overflow="visible">
      <text
        x="16"
        y="13"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="12.5"
        fontWeight="700"
        letterSpacing="-0.4"
        fill="#232F3E"
      >
        aws
      </text>
      <path d="M4 16.2c6.8 4 16.6 4.2 23.2.4" stroke="#FF9900" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M24.6 15.2l3.2.9-1 3.1" stroke="#FF9900" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function VercelIcon(props: IconProps) {
  return (
    <svg {...base(props)} fill="currentColor">
      <path d="M12 2.5 23.5 21.5H.5L12 2.5Z" />
    </svg>
  );
}

export function PostgresIcon(props: IconProps) {
  return (
    <svg {...base(props)} viewBox="0 0 32 32">
      <path d="M22.8 3.6c-1.3-.4-2.7-.6-4.2-.5-1 0-2 .2-2.9.5-.8-.3-1.8-.5-3-.5-2.2 0-4 .6-5.3 1.8C5.9 6.2 5.1 8.3 5 11c-.1 3 1 7.6 2.6 10.6 1 1.9 2 3 3.1 3.3.6.2 1.5.1 2.3-.8l.2-.2c.3.2.7.3 1.1.3.2.8.3 1.7.3 2.3 0 1.9 1.1 3.3 3 3.6 1.8.3 3.6-.7 4.2-3l.6-3.6c.9 0 1.9-.2 2.8-.6 1.1-.5 1.7-1.2 1.6-2-.1-.6-.6-1-1.4-1-.4 0-.8.1-1.1.1 1.5-2.6 2.7-6.3 2.9-9.6.2-2.6-.4-4.6-1.8-5.9-.8-.8-1.6-1.2-2.6-1.4Z" fill="#336791" />
      <path d="M12.2 9.5c.6 0 1 .3 1 .6s-.5.6-1 .6-1-.3-1-.6.4-.6 1-.6Zm9 0c.6 0 1 .3 1 .6s-.4.6-1 .6-1-.3-1-.6.4-.6 1-.6ZM17 6.4c2.4-.9 5.3-.6 6.6.8 1 1 1.4 2.6 1.3 4.6-.2 3-1.4 6.6-2.8 9-.8 1.3-1.6 1.8-2.2 2l-.7 4.7c-.4 1.6-1.4 2.2-2.6 2s-1.8-1-1.8-2.3c0-1.3-.4-3.4-.9-4.4" stroke="#fff" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function SqlServerIcon(props: IconProps) {
  return (
    <svg {...base(props)} viewBox="0 0 32 32">
      <path d="M7 4c5 2 12 1 17-1-2 4-7 7-12 8 6 0 12-1 16 1-6 2-13 3-19 3 5 1 10 3 13 6-5-1-11-2-16-1 3 2 6 5 7 9-4-4-9-6-13-7 2-2 4-4 5-6-2-1-3-3-4-5 3 0 5 0 7-1-1-2-1-4-1-6Z" fill="#CC2927" />
      <path d="M7 4c2 3 4 6 5 7M4 23c3-2 6-4 9-5" stroke="#fff" strokeWidth=".8" fill="none" opacity=".7" />
    </svg>
  );
}
