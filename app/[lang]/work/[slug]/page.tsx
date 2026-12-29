import "../../hero.css";
import "../../sections.css";
import "../article.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { JSX } from "react";
import { basePath } from "../../../base-path";
import { dictionaries, hasLocale } from "../../dictionaries";
import { articles, formatDate, type Slug } from "../articles";
import { articlesEn } from "../articles-en";
import { articlesTh } from "../articles-th";

export const dynamicParams = false;

interface Params {
  params: Promise<{ lang: string; slug: string }>;
}

export function generateStaticParams(): { slug: Slug }[] {
  return articles.map(({ slug }) => ({ slug }));
}

const find = (slug: string): (typeof articles)[number] | undefined =>
  articles.find((article) => article.slug === slug);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const article = find(slug);
  if (!hasLocale(lang) || !article) return {};
  const copy = (lang === "th" ? articlesTh : articlesEn)[article.slug];
  return {
    title: `${copy.title} | Digihealth`,
    description: copy.summary,
    // Without this the article inherits the home page's canonical address from the layout.
    alternates: {
      canonical: `/${lang}/work/${slug}`,
      languages: { th: `/th/work/${slug}`, en: `/en/work/${slug}` },
    },
  };
}

export default async function ArticlePage({
  params,
}: Params): Promise<JSX.Element> {
  const { lang, slug } = await params;
  const article = find(slug);
  if (!hasLocale(lang) || !article) notFound();
  const t = dictionaries[lang];
  const copy = (lang === "th" ? articlesTh : articlesEn)[article.slug];

  return (
    <article className="article">
      <header>
        <h1>{copy.title}</h1>
        <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
        <Link className="link" href={`/${lang}#work`}>
          {t.work.back}
        </Link>
      </header>
      <div className="article-body">
        {copy.blocks.map((block, i) => {
          // Blocks never reorder, so the position is a stable key.
          const key = `${article.slug}-${i}`;
          if ("h" in block) return <h2 key={key}>{block.h}</h2>;
          if ("p" in block) return <p key={key}>{block.p}</p>;
          const image = article.images[block.img];
          const picture = (
            <Image
              src={image.src}
              alt={copy.alts[block.img]}
              width={image.width}
              height={image.height}
              sizes={`(min-width: 62.5rem) ${image.poster ? 32 : 46}rem, 100vw`}
            />
          );
          return (
            <figure key={key} className={image.poster ? "poster" : undefined}>
              {picture}
              {block.caption && <figcaption>{block.caption}</figcaption>}
              {image.poster && (
                <a
                  className="link"
                  href={`${basePath}${image.src}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.work.fullSize}
                </a>
              )}
            </figure>
          );
        })}
      </div>
    </article>
  );
}
