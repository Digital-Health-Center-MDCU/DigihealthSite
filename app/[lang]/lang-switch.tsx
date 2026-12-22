"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { JSX } from "react";

const names = { th: "ไทย", en: "EN" };

/** Language links that keep the reader on the same page: only the first path segment changes. */
export function LangSwitch({
  lang,
  label,
}: {
  lang: string;
  label: string;
}): JSX.Element {
  const rest = usePathname().split("/").slice(2).join("/");
  return (
    <nav className="lang" aria-label={label}>
      {Object.entries(names).map(([code, name]) => (
        <Link
          key={code}
          href={rest ? `/${code}/${rest}` : `/${code}`}
          hrefLang={code}
          lang={code}
          aria-current={lang === code ? "true" : undefined}
          // The same page in the other language: stay where the reader is.
          scroll={false}
        >
          {name}
        </Link>
      ))}
    </nav>
  );
}
