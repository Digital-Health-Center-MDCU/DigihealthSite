// Writes the intro: the document for `clayzo render-frame` and `clayzo review`, and the packaged file the site plays.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { packageClayzoBundle } from "@clayzo/animation/authoring";
import { buildIntro } from "./document.ts";

const document = buildIntro();
mkdirSync("intro/out", { recursive: true });
writeFileSync("intro/out/intro.json", JSON.stringify(document));

const { bytes } = packageClayzoBundle(document, {
  assetBytes: {
    logo: new Uint8Array(readFileSync("public/brand/digihealth-logo.png")),
  },
});
writeFileSync("public/intro.clayzo", bytes);
console.log(
  `intro ${document.revision.slice(0, 12)}: ${bytes.length} bytes in public/intro.clayzo`,
);
