import type { Metadata } from "next";
import { Anuphan } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { JSX, ReactNode } from "react";
import "../globals.css";
import { pageHref } from "../base-path";
import "./intro.css";
import "./theme.css";
import { dictionaries, hasLocale, locales } from "./dictionaries";
import { Intro, IntroScript } from "./intro";
import { LangSwitch } from "./lang-switch";
import { Particles } from "./particles";
import { ThemeScript, ThemeSwitch } from "./theme-switch";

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
    // Search engines need full addresses for the language pair. The site keeps the old site's domain.
    metadataBase: new URL("https://digihealth.md.chula.ac.th"),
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
  const home = pageHref(`/${lang}`);
  const links = [
    [`${home}#program`, t.nav.program],
    [`${home}#courses`, t.nav.courses],
    [`${home}#format`, t.nav.format],
    [`${home}#committee`, t.nav.committee],
    [`${home}#work`, t.nav.work],
    [`${home}#faq`, t.nav.faq],
    [`${home}#admission`, t.nav.admission],
  ];

  return (
    // The inline script may set data-theme on <html> before React hydrates.
    <html lang={lang} className={anuphan.variable} suppressHydrationWarning>
      <body>
        <ThemeScript />
        <IntroScript />
        <Intro skip={t.nav.skipIntro} />
        <Particles />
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
          <LangSwitch lang={lang} label={t.nav.language} />
          <ThemeSwitch toDark={t.nav.toDark} toLight={t.nav.toLight} />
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
          <address>
            <strong>{t.footer.office}</strong>
            {t.footer.address}
            <br />
            {t.footer.hours}
            <br />
            {t.footer.phoneLabel} <a href="tel:+66942654491">0-94-265-4491</a>
            <br />
            {t.footer.emailLabel}{" "}
            <a href="mailto:digitalhealth@chula.md">digitalhealth@chula.md</a>
          </address>
        </footer>
      </body>
    </html>
  );
}
