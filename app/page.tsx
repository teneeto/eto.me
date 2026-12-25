import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { CopyEmail } from "@/components/copy-email";
import { EntryList } from "@/components/entry-list";
import { PullRequestChart } from "@/components/pull-request-chart";
import { jobs } from "@/lib/experience";
import { openSource, products } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-16 scroll-mt-8">
      <h2 className="mb-5 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default function HomePage() {
  return (
    <main id="main" className="pt-14 sm:pt-20">
      <Image
        src="eto"
        alt="Eto smiling, in glasses and a striped polo shirt"
        width={384}
        height={384}
        sizes="72px"
        priority
        className="size-18 rounded-full"
      />
      <h1 className="mt-5 text-2xl font-semibold">Eto Olei</h1>
      <p className="text-muted">Senior React Native and React engineer</p>

      <div className="mt-6 space-y-4">
        <p>
          For more than 8 years I’ve built software people use at work: expense tools for Expensify, precision
          farming apps for AGCO and, today, enterprise HR apps at SeamlessHR.
        </p>
        <p>
          Most of my work is in React Native, React and TypeScript. When a feature needs it, I also work in
          Kotlin and Swift. I’m based in Abuja, Nigeria.
        </p>
      </div>

      <ul className="mt-5 flex flex-wrap gap-x-5">
        {[
          { label: "CV", href: site.cv },
          ...site.social,
          { label: "Email", href: `mailto:${site.email}` },
        ].map(({ label, href }) => (
          <li key={label}>
            <a href={href} className="link block py-2">
              {label}
            </a>
          </li>
        ))}
      </ul>

      <Section id="work" title="Open source">
        <EntryList entries={openSource} />
        <PullRequestChart />
      </Section>

      <Section title="Products">
        <EntryList entries={products} />
      </Section>

      <Section title="Teaching">
        <p>
          At Callstack I also gave workshops on React, data persistence and app performance, including
          sessions for Amazon, General Motors and AutoZone.
        </p>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="space-y-7">
          {jobs.map(({ company, title, start, end, points }) => (
            <li key={company}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-medium">{company}</h3>
                <p className="text-sm text-muted">
                  {start} to {end === "Present" ? "now" : end}
                </p>
              </div>
              <p>{title}</p>
              {points.map((point) => (
                <p key={point} className="mt-1 text-muted">
                  {point}
                </p>
              ))}
            </li>
          ))}
        </ol>
      </Section>

      <Section id="contact" title="Get in touch">
        <p>Write to me about a role, a project or a talk.</p>
        <CopyEmail />
      </Section>
    </main>
  );
}
