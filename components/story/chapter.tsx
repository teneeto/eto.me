import type { CSSProperties, ReactNode } from "react";

type ChapterProps = {
  id: string;
  /** Sky colours for day and night. */
  sky: [string, string];
  scene: ReactNode;
  children: ReactNode;
  labelledBy: string;
};

/** One spread of the book: a pop-up scene that stands on a printed page. */
export function Chapter({ id, sky, scene, children, labelledBy }: ChapterProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className="chapter">
      <div className="spread" data-spread={id}>
        <div className="scene" style={{ background: `light-dark(${sky[0]}, ${sky[1]})` } as CSSProperties}>
          {scene}
        </div>
        <div className="book-page">
          <svg viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden className="book-edge">
            <path d="M0 40 V12 C180 -8 420 2 500 30 C580 2 820 -8 1000 12 V40 Z" />
          </svg>
          <div className="shell">{children}</div>
        </div>
      </div>
    </section>
  );
}
