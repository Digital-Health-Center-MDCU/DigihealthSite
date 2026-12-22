import type { Metadata } from "next";
import { Anuphan } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { JSX, ReactNode } from "react";
import "../globals.css";
import { dictionaries, hasLocale, locales } from "./dictionaries";

const anuphan = Anuphan({
  subsets: ["thai", "latin"],
  display: "swap",
  variable: "--font-anuphan",
});

interface LangParams {
  params: Promise<{ lang: string }>;
}

export const dynamicParams = false;

export function generateStaticParams(): { lang: string }[] {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LangParams): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = dictionaries[lang];
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/${lang}`, languages: { th: "/th", en: "/en" } },
  };
}

export default async function LangLayout({
  children,
  params,
}: LangParams & { children: ReactNode }): Promise<JSX.Element> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = dictionaries[lang];
  const links = [
    ["#program", t.nav.program],
    ["#courses", t.nav.courses],
    ["#format", t.nav.format],
    ["#committee", t.nav.committee],
    ["#work", t.nav.work],
    ["#faq", t.nav.faq],
    ["#admission", t.nav.admission],
  ];

  return (
    <html lang={lang} className={anuphan.variable}>
      <body>
        <a className="skip" href="#main">
          {t.nav.skip}
        </a>
        <header className="site-header">
          <Link className="brand" href={`/${lang}`} aria-label={t.nav.home}>
            <Image
              src="/brand/digihealth-logo.png"
              alt="Digi Health"
              width={866}
              height={226}
              priority
            />
          </Link>
          <nav className="site-nav" aria-label={t.nav.label}>
            {links.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <nav className="lang" aria-label={t.nav.language}>
            <Link
              href="/th"
              hrefLang="th"
              lang="th"
              aria-current={lang === "th" ? "true" : undefined}
            >
              ไทย
            </Link>
            <Link
              href="/en"
              hrefLang="en"
              lang="en"
              aria-current={lang === "en" ? "true" : undefined}
            >
              EN
            </Link>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <Image
            src="/brand/mdcu-logo.png"
            alt={t.footer.logoAlt}
            width={274}
            height={271}
          />
          <p>
            <strong>{t.footer.unit}</strong>
            {t.footer.faculty}
          </p>
          <p className="footer-program">{t.footer.programName}</p>
        </footer>
      </body>
    </html>
  );
}
