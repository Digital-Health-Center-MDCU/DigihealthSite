import type { Locale } from "../dictionaries";

/** One piece of an article, in reading order. `img` is an index into the article's images. */
export type Block =
  { h: string } | { p: string } | { img: number; caption: string };

export interface ArticleImage {
  src: string;
  width: number;
  height: number;
  /** A research poster: shown whole, with a link to the full-size file. */
  poster: boolean;
}

export interface ArticleCopy {
  title: string;
  summary: string;
  /** Alt text for each image, in the order of `images`. */
  alts: string[];
  blocks: Block[];
}

const photo = (src: string): ArticleImage => ({
  src,
  width: 1600,
  height: 900,
  poster: false,
});

// Student work articles from the old site, newest first. Dates are the old articles' own.
export const articles = [
  {
    slug: "afsn-2026",
    date: "2026-11-03",
    images: [
      { src: "/work/afsn-2026-1.jpg", width: 794, height: 1123, poster: true },
    ],
  },
  {
    slug: "siriraj-mit-hackathon",
    date: "2026-10-20",
    images: [
      photo("/work/siriraj-mit-hackathon-1.jpg"),
      photo("/work/siriraj-mit-hackathon-2.jpg"),
      photo("/work/siriraj-mit-hackathon-3.jpg"),
    ],
  },
  {
    slug: "ieee-embs-bhi-2026",
    date: "2026-10-14",
    images: [
      {
        src: "/work/ieee-embs-bhi-2026-1.jpg",
        width: 1787,
        height: 2527,
        poster: true,
      },
    ],
  },
  {
    slug: "mamamate-asia-pacific-hackathon",
    date: "2026-09-22",
    images: [photo("/photos/mamamate-team.jpg")],
  },
  {
    slug: "ieee-healthcom-2026",
    date: "2026-09-14",
    images: [
      {
        src: "/work/ieee-healthcom-2026-1.jpg",
        width: 1785,
        height: 2525,
        poster: true,
      },
    ],
  },
] as const satisfies readonly {
  slug: string;
  date: string;
  images: readonly ArticleImage[];
}[];

export type Slug = (typeof articles)[number]["slug"];

/** A long date: the Buddhist era in Thai, the common era in English. */
export function formatDate(date: string, lang: Locale): string {
  return new Intl.DateTimeFormat(
    lang === "th" ? "th-TH-u-ca-buddhist" : "en-GB",
    { dateStyle: "long", timeZone: "UTC" },
  ).format(new Date(date));
}
