"use client";

import { basePath } from "./app/base-path.ts";

/** Static export only: there is no server to resize pictures, so each one is served as the file it is. */
export default function imageLoader({ src }: { src: string }): string {
  return `${basePath}${src}`;
}
