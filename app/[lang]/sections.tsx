import Image from "next/image";
import Link from "next/link";
import type { JSX } from "react";
import type { Locale } from "./dictionaries";
import type { Dictionary } from "./dictionaries/th";
import { articles, formatDate } from "./work/articles";
import { articlesEn } from "./work/articles-en";
import { articlesTh } from "./work/articles-th";

interface Fact {
  term: string;
  desc: string;
}

interface Course {
  name: string;
  desc: string;
}

export function FactList({ items }: { items: Fact[] }): JSX.Element {
  return (
    <dl className="facts">
      {items.map(({ term, desc }) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{desc}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SectionHead({
  title,
  lead,
}: {
  title: string;
  lead: string;
}): JSX.Element {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      <p>{lead}</p>
    </div>
  );
}

/** Course names are English in both languages; the description follows the page. */
export function CourseList({ items }: { items: Course[] }): JSX.Element {
  return (
    <ul className="courses">
      {items.map(({ name, desc }) => (
        <li key={name}>
          <details className="fold">
            <summary lang="en">{name}</summary>
            <p>{desc}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}

export function Audience({ t }: { t: Dictionary }): JSX.Element {
  return (
    <section className="section" id="for">
      <SectionHead title={t.audience.title} lead={t.audience.lead} />
      <div>
        <FactList items={t.audience.groups} />
        <h3 className="label sub">{t.audience.backgroundTitle}</h3>
        <p className="note">{t.audience.background}</p>
        <FactList items={t.audience.bridges} />
      </div>
    </section>
  );
}

export function Careers({ t }: { t: Dictionary }): JSX.Element {
  return (
    <section className="section" id="careers">
      <SectionHead title={t.careers.title} lead={t.careers.lead} />
      <ul className="work-list">
        {t.careers.roles.map((role) => (
          <li key={role}>{role}</li>
        ))}
      </ul>
    </section>
  );
}

export function Committee({ t }: { t: Dictionary }): JSX.Element {
  return (
    <section className="section" id="committee">
      <SectionHead title={t.committee.title} lead={t.committee.lead} />
      <ul className="people">
        {t.committee.members.map(({ term, desc }, i) => (
          <li key={term}>
            {/* Portraits are in the old site's order, public/committee/01.jpg to 14.jpg. The name beside each one is its label. */}
            <Image
              src={`/committee/${String(i + 1).padStart(2, "0")}.jpg`}
              alt=""
              width={240}
              height={240}
              sizes="5rem"
            />
            {/* Names are Thai in both languages. */}
            <p>
              <strong lang="th">{term}</strong>
              {desc}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Faq({ t }: { t: Dictionary }): JSX.Element {
  return (
    <section className="section" id="faq">
      <SectionHead title={t.faq.title} lead={t.faq.lead} />
      <div className="faq">
        {t.faq.items.map(({ q, a, points, href }) => (
          <details className="fold" key={q}>
            <summary>{q}</summary>
            {a && <p>{a}</p>}
            {href && (
              <p>
                <a className="link" href={href}>
                  {t.faq.more}
                </a>
              </p>
            )}
            {points.length > 0 && (
              <ul>
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </details>
        ))}
      </div>
    </section>
  );
}

/** Student work: one entry per article, newest first; the whole entry links to its article. */
export function Work({
  t,
  lang,
}: {
  t: Dictionary;
  lang: Locale;
}): JSX.Element {
  const copies = lang === "th" ? articlesTh : articlesEn;
  return (
    <section className="section" id="work">
      <SectionHead title={t.work.title} lead={t.work.lead} />
      <ul className="entries">
        {articles.map(({ slug, date, images: [image] }) => (
          <li key={slug}>
            <Link href={`/${lang}/work/${slug}`}>
              <Image
                className={image.poster ? "poster" : undefined}
                src={image.src}
                alt=""
                width={image.width}
                height={image.height}
                sizes="(min-width: 45rem) 14rem, 100vw"
              />
              <span>
                <time dateTime={date}>{formatDate(date, lang)}</time>
                <strong>{copies[slug].title}</strong>
                <span>{copies[slug].summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
