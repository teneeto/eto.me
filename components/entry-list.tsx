import Image from "next/image";
import type { Entry } from "@/lib/projects";

/** A plain list of linked work. A small picture is shown when the entry has one. */
export function EntryList({ entries }: { entries: (Entry & { image?: string })[] }) {
  return (
    <ul className="space-y-6">
      {entries.map(({ name, summary, when, href, image }) => (
        <li key={name}>
          <a href={href} className="group flex items-start gap-4">
            {image && (
              <Image
                src={image}
                alt=""
                width={1280}
                height={726}
                sizes="96px"
                className="mt-1 h-auto w-20 shrink-0 rounded border border-line sm:w-24"
              />
            )}
            <span className="flex-1">
              <span className="flex items-baseline justify-between gap-4">
                <span className="font-medium underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-accent">
                  {name}
                </span>
                <span className="shrink-0 text-sm text-muted">{when}</span>
              </span>
              <span className="block text-muted">{summary}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
