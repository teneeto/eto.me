"use client";

import { useState } from "react";
import { pullRequests, type PullRequest, type PullRequestKind } from "@/lib/pull-requests";

const kinds: { id: PullRequestKind; label: string; swatch: string }[] = [
  { id: "accounting", label: "Accounting and tax", swatch: "bg-accent" },
  { id: "modernising", label: "Moving old code to hooks and TypeScript", swatch: "bg-(--chart-second)" },
  { id: "interface", label: "Interface work and fixes", swatch: "bg-(--chart-third)" },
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
    <figure>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
        {kinds.map(({ id, label, swatch }) => (
          <li key={id} className="flex items-center gap-2">
            <span aria-hidden className={`size-3.5 ${swatch}`} />
            {label} ({pullRequests.filter(({ kind }) => kind === id).length})
          </li>
        ))}
      </ul>

      <ol data-grain-chart className="chart-blocks mt-8 grid grid-cols-15 items-end gap-x-[3px] sm:gap-x-1.5">
        {months.map(({ id, items }) => {
          const date = new Date(`${id}-01T00:00:00Z`);
          const showYear = id.endsWith("-01") || id === months[0].id;
          return (
            <li key={id}>
              <ul className="flex flex-col-reverse gap-[3px] sm:gap-1.5">
                {items.map((item) => (
                  <li key={item.number}>
                    <a
                      data-grain-block
                      href={`https://github.com/Expensify/App/pull/${item.number}`}
                      aria-label={`${item.title}, merged ${fullDate.format(new Date(item.merged))}`}
                      onMouseEnter={() => setActive(item)}
                      onFocus={() => setActive(item)}
                      className={`block h-6 outline-offset-2 sm:h-9 ${swatches[item.kind]} ${
                        item.number === active.number ? "outline-2 outline-ink" : ""
                      }`}
                    />
                  </li>
                ))}
              </ul>
              <div className="mt-2 border-t border-line pt-2 text-center text-[0.8125rem] leading-tight text-muted">
                <span className="sm:hidden">{monthName.format(date).charAt(0)}</span>
                <span className="hidden sm:inline">{monthName.format(date)}</span>
                <span className="block h-4 whitespace-nowrap">{showYear ? id.slice(0, 4) : ""}</span>
              </div>
            </li>
          );
        })}
      </ol>

      <figcaption className="mt-4 min-h-14">
        <span className="text-lg font-medium">{active.title}</span>
        <span className="block text-muted">Merged {fullDate.format(new Date(active.merged))}</span>
      </figcaption>
    </figure>
  );
}
