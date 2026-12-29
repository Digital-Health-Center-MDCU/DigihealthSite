import "./program-video.css";
import type { JSX } from "react";
import type { Dictionary } from "./dictionaries/th";

/** The program's intro video under the card stunt, played from YouTube. */
export function ProgramVideo({ t }: { t: Dictionary }): JSX.Element {
  return (
    <section className="section program-video" id="video">
      <div className="section-head">
        <h2>{t.video.title}</h2>
      </div>
      <div className="film-frame">
        {/* nocookie host: YouTube sets no cookies until the visitor presses play. Starts at 1:25, as the owner's link does. */}
        <iframe
          src="https://www.youtube-nocookie.com/embed/4rbLItJWFps?start=85"
          title={t.video.title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </section>
  );
}
