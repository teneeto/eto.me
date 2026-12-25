"use client";

import { useState } from "react";
import { pullRequests, type PullRequest, type PullRequestKind } from "@/lib/pull-requests";

const kinds: { id: PullRequestKind; label: string; swatch: string }[] = [
  { id: "accounting", label: "Accounting and tax", swatch: "bg-accent" },
  { id: "modernising", label: "Hooks and TypeScript", swatch: "bg-(--chart-second)" },
  { id: "interface", label: "Interface", swatch: "bg-(--chart-third)" },
];

const swatches = Object.fromEntries(kinds.map(({ id, swatch }) => [id, swatch]));

function monthsBetween(first: string, last: string) {
  const months: string[] = [];
  const [lastYear, lastMonth] = last.split("-").map(Number);
  let [year, month] = first.split("-").map(Number);
  while (year < lastYear || (year === lastYear && month <= lastMonth)) {
    months.push(`${year}-${String(month).padStart(2, "0")}`);
    month += 1;
    if (month > 12) {
      month = 1;
      year += 1;
    }
  }
  return months;
}

const months = monthsBetween(pullRequests[0].merged, pullRequests[pullRequests.length - 1].merged).map(
  (id) => ({
    id,
    items: pullRequests
      .filter(({ merged }) => merged.startsWith(id))
      .sort((a, b) => a.kind.localeCompare(b.kind)),
  }),
);

const monthName = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });
const fullDate = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

const accountingPage = pullRequests.find(({ number }) => number === 39652) ?? pullRequests[0];

export function PullRequestChart() {
  const [active, setActive] = useState<PullRequest>(accountingPage);

  return (
    <figure className="mt-9 text-sm">
      <figcaption>My merged Expensify pull requests, by month. Each block opens one.</figcaption>
      <ol className="mt-5 grid grid-cols-15 items-end gap-x-1">
        {months.map(({ id, items }) => {
          const date = new Date(`${id}-01T00:00:00Z`);
          const showYear = id.endsWith("-01") || id === months[0].id;
          return (
            <li key={id}>
              <ul className="flex flex-col-reverse">
                {items.map((item) => (
                  <li key={item.number}>
                    <a
                      href={`https://github.com/Expensify/App/pull/${item.number}`}
                      aria-label={`${item.title}, merged ${fullDate.format(new Date(item.merged))}`}
                      onMouseEnter={() => setActive(item)}
                      onFocus={() => setActive(item)}
                      className="block pt-[3px]"
                    >
                      <span
                        className={`block h-3.5 rounded-[2px] ${swatches[item.kind]} ${
                          item.number === active.number ? "outline-1 outline-offset-1 outline-ink" : ""
                        }`}
                      />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-1.5 border-t border-line pt-1.5 text-center text-xs leading-tight text-muted">
                <span className="sm:hidden">{monthName.format(date).charAt(0)}</span>
                <span className="hidden sm:inline">{monthName.format(date)}</span>
                <span className="block h-4 whitespace-nowrap">{showYear ? id.slice(0, 4) : ""}</span>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-2 min-h-11 sm:min-h-0">
        {active.title} <span className="text-muted">{fullDate.format(new Date(active.merged))}</span>
      </p>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-muted">
        {kinds.map(({ id, label, swatch }) => (
          <li key={id} className="flex items-center gap-2">
            <span aria-hidden className={`size-2.5 rounded-[2px] ${swatch}`} />
            {label}
          </li>
        ))}
      </ul>
    </figure>
  );
}
