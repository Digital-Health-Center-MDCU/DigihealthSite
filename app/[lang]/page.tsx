import "./hero.css";
import "./sections.css";
import "./work/entries.css";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { JSX } from "react";
import { CardStand } from "./card-stand";
import { dictionaries, hasLocale } from "./dictionaries";
import { ProgramVideo } from "./program-video";
import {
  Audience,
  Careers,
  Committee,
  CourseList,
  FactList,
  Faq,
  SectionHead,
  Work,
} from "./sections";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<JSX.Element> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = dictionaries[lang];

  return (
    <>
      <section className="hero">
        <div className="hero-top">
          <h1>
            <span className="sr-only">{t.hero.offer} </span>
            <span>{t.hero.title[0]}</span>
            <span>{t.hero.title[1]}</span>
          </h1>
          <div className="hero-side">
            <p>{t.hero.programName}</p>
            <div className="actions">
              <a className="btn" href="#admission">
                {t.hero.cta}
              </a>
              <a className="link" href="#courses">
                {t.hero.secondary}
              </a>
            </div>
          </div>
        </div>
        <CardStand
          phrases={t.hero.phrases}
          label={t.hero.standLabel}
          pauseLabel={t.hero.pause}
          playLabel={t.hero.play}
        />
      </section>

      <ProgramVideo t={t} />

      <section className="section" id="program">
        <SectionHead title={t.program.title} lead={t.program.lead} />
        <div>
          <FactList items={t.program.facts} />
          {t.program.why.map((paragraph) => (
            <p className="note" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <Audience t={t} />

      <section className="section" id="courses">
        <SectionHead title={t.courses.title} lead={t.courses.lead} />
        <div>
          <h3 className="label">{t.courses.requiredLabel}</h3>
          <CourseList items={t.courses.required} />
          <h3 className="label">{t.courses.electiveLabel}</h3>
          <CourseList items={t.courses.electives} />
        </div>
      </section>

      <section className="section" id="format">
        <SectionHead title={t.format.title} lead={t.format.lead} />
        <div>
          <FactList items={t.format.rows} />
          <figure className="photo">
            <Image
              src="/photos/design-thinking-workshop.jpg"
              alt={t.work.workshopAlt}
              width={1800}
              height={1012}
              sizes="(min-width: 62.5rem) 52vw, 100vw"
            />
            <figcaption className="pin">{t.work.workshopCaption}</figcaption>
          </figure>
        </div>
      </section>

      <Careers t={t} />

      <Committee t={t} />

      <Work t={t} lang={lang} />

      <Faq t={t} />

      <section className="section admission" id="admission">
        <SectionHead title={t.admission.title} lead={t.admission.lead} />
        <div>
          <h3 className="label">{t.admission.whoTitle}</h3>
          {/* The first two rows are the two backgrounds the program takes: they lead, the other conditions follow. */}
          <dl className="tracks">
            {t.admission.who.slice(0, 2).map(({ term, desc }) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{desc}</dd>
              </div>
            ))}
          </dl>
          <dl className="facts reqs">
            {t.admission.who.slice(2).map(({ term, desc }) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{desc}</dd>
              </div>
            ))}
          </dl>
          <h3 className="label sub">{t.admission.stagesTitle}</h3>
          <ol className="stages">
            {t.admission.stages.map(({ term, desc }) => (
              <li className="stage" key={term}>
                {/* Non-breaking spaces keep each date whole; a date range may only break after its dash. */}
                <span className="stage-date">
                  {desc.replace(/(?<!–) /g, "\u00a0")}
                </span>
                <span>{term}</span>
              </li>
            ))}
          </ol>
          <p className="note">
            {t.admission.regNote}{" "}
            <a
              className="link"
              href="https://www.reg.chula.ac.th/th/"
              rel="noreferrer"
            >
              {t.admission.regLink}
            </a>
          </p>
          <h3 className="label sub">{t.admission.docsTitle}</h3>
          <ul className="docs">
            {t.admission.docs.map(({ label, href }) => (
              <li key={href}>
                <a href={href} rel="noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
