import type { ReactNode } from "react";

type Props = { id: string; title: string; raised?: boolean; children: ReactNode };

/** One chapter of the page: its title on the left, its content on the right. */
export function Section({ id, title, raised = false, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`band scroll-mt-10 border-t border-line ${raised ? "bg-raised" : ""}`}
    >
      <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.9fr]">
        <h2 id={`${id}-title`} className="text-section">
          {title}
        </h2>
        <div>{children}</div>
      </div>
    </section>
  );
}
