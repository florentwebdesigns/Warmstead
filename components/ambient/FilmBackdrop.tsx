import { AmbientMedia } from "./AmbientMedia";
import type { Ambience } from "@/lib/ambience";

/**
 * Runs a film behind a long stretch of content. The film is pinned to the
 * viewport while its sections scroll over it, dimmed and vignetted so ivory
 * type stays easy to read, and finished with the same grain as the hero.
 */
export function FilmBackdrop({ media, children }: { media: Ambience; children: React.ReactNode }) {
  return (
    <div className="on-dark relative isolate bg-hearth">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <AmbientMedia media={media} className="scale-[1.04]" />
          <div className="absolute inset-0 bg-[rgba(30,20,13,0.58)]" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_45%,rgba(30,20,13,0)_0%,rgba(30,20,13,0.55)_100%)]" />
          <div className="grain absolute inset-0" />
        </div>
      </div>
      {children}
    </div>
  );
}
