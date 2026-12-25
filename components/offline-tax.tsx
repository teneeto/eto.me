"use client";

import { useEffect, useState } from "react";

const home = "USD";
const currencies = ["USD", "EUR", "GBP"] as const;
type Currency = (typeof currencies)[number];

const rates = {
  workspace: { label: "Workspace default", percent: 10 },
  foreign: { label: "Foreign currency default", percent: 5 },
};

const decisions = [
  {
    text: "Changing the amount or the rate updates the tax straight away, with or without a connection.",
    number: 40443,
  },
  {
    text: "Switching to another currency picks the workspace’s foreign rate. Switching back restores its default.",
    number: 40443,
  },
  {
    text: "Entering the same value again doesn’t call the server, and tax can’t go above the maximum for its rate.",
    number: 33927,
  },
];

const segment =
  "min-h-11 cursor-pointer rounded-[3px] px-4 font-medium transition-colors aria-pressed:bg-ink aria-pressed:text-ground";

function TaxDemo() {
  const [amount, setAmount] = useState("120.00");
  const [currency, setCurrency] = useState<Currency>(home);
  const [online, setOnline] = useState(false);
  const [saved, setSaved] = useState({ amount: 120, currency: home as Currency });

  const value = Number(amount) || 0;
  const rate = currency === home ? rates.workspace : rates.foreign;
  // The tax is already inside the total, so it is the total minus the part before tax.
  const tax = value - value / (1 + rate.percent / 100);
  const money = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
  });
  const waiting = value !== saved.amount || currency !== saved.currency;

  useEffect(() => {
    if (!online || !waiting) return;
    const timer = setTimeout(() => setSaved({ amount: value, currency }), 900);
    return () => clearTimeout(timer);
  }, [online, waiting, value, currency]);

  let status = "Everything is synced.";
  if (waiting)
    status = online ? "Syncing your change…" : "Saved on this device. It will sync when you’re back online.";

  return (
    <div className="rounded-lg border border-line bg-raised p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-2xl">Try it</h3>
        <div role="group" aria-label="Connection" className="flex rounded border border-line p-1">
          <button type="button" aria-pressed={!online} onClick={() => setOnline(false)} className={segment}>
            Offline
          </button>
          <button type="button" aria-pressed={online} onClick={() => setOnline(true)} className={segment}>
            Online
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-[1fr_auto]">
        <div>
          <label htmlFor="expense-amount" className="text-muted">
            Expense total
          </label>
          <input
            id="expense-amount"
            inputMode="decimal"
            autoComplete="off"
            value={amount}
            onChange={(event) => {
              const next = event.target.value.replace(",", ".");
              if (/^\d{0,6}(\.\d{0,2})?$/.test(next)) setAmount(next);
            }}
            className="field text-3xl! tabular-nums"
          />
        </div>
        <div>
          <p id="expense-currency" className="text-muted">
            Currency
          </p>
          <div
            role="group"
            aria-labelledby="expense-currency"
            className="mt-2 flex rounded border border-line p-1"
          >
            {currencies.map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={code === currency}
                onClick={() => setCurrency(code)}
                className={segment}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </div>

      <dl className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-6">
        <div>
          <dt className="text-muted">Tax rate</dt>
          <dd className="text-lg">
            {rate.label}, {rate.percent}%
          </dd>
        </div>
        <div className="sm:text-right">
          <dt className="text-muted">Tax amount</dt>
          <dd className="text-4xl font-medium tracking-tight text-accent tabular-nums">
            {money.format(tax)}
          </dd>
        </div>
      </dl>

      <p role="status" className="mt-6 flex min-h-12 items-start gap-3 sm:min-h-6">
        <span
          aria-hidden
          className={`mt-2 size-2.5 shrink-0 rounded-full border border-accent ${waiting ? "" : "bg-accent"}`}
        />
        {status}
      </p>
    </div>
  );
}

export function OfflineTax() {
  return (
    <section aria-labelledby="offline-tax" className="band">
      <div className="shell grid items-start gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <h2 id="offline-tax" className="text-section">
            Making tax work without a signal
          </h2>
          <p className="mt-7 max-w-[34rem] text-lg">
            People often log an expense from a taxi or a plane. The tax on it still has to be right before the
            phone can reach a server, so I built the fields, the editing and then the offline support.
          </p>
          <ul className="mt-8 max-w-[36rem] border-b border-line">
            {decisions.map(({ text, number }) => (
              <li key={text} className="border-t border-line py-4">
                {text}{" "}
                <a
                  href={`https://github.com/Expensify/App/pull/${number}`}
                  className="link whitespace-nowrap"
                >
                  See the code<span className="sr-only"> in pull request {number}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <TaxDemo />
          <p className="mt-4 text-[0.9375rem] text-muted">
            A small model I made for this page, with example rates. It isn’t Expensify’s own screen or code.
          </p>
        </div>
      </div>
    </section>
  );
}
