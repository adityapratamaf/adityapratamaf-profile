import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { profile } from "@/data/profile";
import { LocaleProvider } from "@/i18n/locale-provider";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const title = `${profile.name} · ${profile.role}`;

export const metadata: Metadata = {
  title,
  description: profile.intro.id,
  openGraph: {
    title,
    description: profile.intro.id,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: ekstensi browser (mis. Bitdefender `bis_register`, Grammarly)
    // menyisipkan atribut ke <html>/<body> sebelum React hydrate. Ini hanya berlaku untuk
    // atribut elemen ini sendiri, bukan komponen di dalamnya.
    <html lang="id" className={`${jakarta.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
