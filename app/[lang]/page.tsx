import "./hero.css";
import "./sections.css";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { JSX } from "react";
import { CardStand } from "./card-stand";
import {
  dictionaries,
  electiveCourses,
  hasLocale,
  requiredCourses,
} from "./dictionaries";

interface Fact {
  term: string;
  desc: string;
}

function FactList({ items }: { items: Fact[] }): JSX.Element {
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

function SectionHead({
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
        <p className="statement">{t.hero.statement}</p>
      </section>

      <section className="section" id="program">
        <SectionHead title={t.program.title} lead={t.program.lead} />
        <FactList items={t.program.facts} />
      </section>

      <section className="section" id="courses">
        <SectionHead title={t.courses.title} lead={t.courses.lead} />
        <div>
          <h3 className="label">{t.courses.requiredLabel}</h3>
          <ul className="courses" lang="en">
            {requiredCourses.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <h3 className="label">{t.courses.electiveLabel}</h3>
          <ul className="electives" lang="en">
            {electiveCourses.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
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

      <section className="section" id="work">
        <SectionHead title={t.work.title} lead={t.work.lead} />
        <div>
          <figure className="photo">
            <Image
              src="/photos/mamamate-team.jpg"
              alt={t.work.photoAlt}
              width={1600}
              height={900}
              sizes="(min-width: 62.5rem) 52vw, 100vw"
            />
            <figcaption className="pin">{t.work.photoCaption}</figcaption>
          </figure>
          <ul className="work-list">
            {t.work.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section admission" id="admission">
        <SectionHead title={t.admission.title} lead={t.admission.lead} />
        <div>
          <h3 className="label">{t.admission.whoTitle}</h3>
          <FactList items={t.admission.who} />
          <table className="stages">
            <caption className="label">{t.admission.stagesTitle}</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">{t.admission.stageHead}</th>
                <th scope="col">{t.admission.statusHead}</th>
              </tr>
            </thead>
            <tbody>
              {t.admission.stages.map((stage) => (
                <tr key={stage}>
                  <th scope="row">{stage}</th>
                  <td>
                    <span className="status">{t.admission.pending}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note">{t.admission.note}</p>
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
        </div>
      </section>
    </>
  );
}
