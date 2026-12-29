/** The path the site is served under: "" at a domain's root, "/DigihealthSite" on GitHub Pages. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** A page's address for a plain link: the static export serves each page as a folder, so it ends in a slash there. */
export const pageHref = (path: string): string =>
  `${basePath}${path}${process.env.STATIC_EXPORT === "true" ? "/" : ""}`;
