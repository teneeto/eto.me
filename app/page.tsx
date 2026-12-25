import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/button-link";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { Experience } from "@/components/experience";
import { GrainField } from "@/components/grain-field";
import { OfflineTax } from "@/components/offline-tax";
import { ProductList } from "@/components/product-list";
import { PullRequestChart } from "@/components/pull-request-chart";
import { Section } from "@/components/section";
import { skills } from "@/lib/experience";
import { contributions } from "@/lib/projects";
import { pullRequests } from "@/lib/pull-requests";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const step = (order: number) => ({ "--step": order }) as CSSProperties;

export default function HomePage() {
  return (
    <main id="main" className="scroll-mt-16">
      <GrainField>
        <section
          aria-labelledby="intro"
          className="shell flex flex-col gap-12 py-14 lg:min-h-[min(60rem,calc(100svh-4rem))] lg:justify-between lg:py-16"
        >
          <h1
            id="intro"
            data-grain-name
            className="grain-name text-name w-fit whitespace-nowrap lg:order-last"
          >
            Eto Olei
          </h1>
          <div className="relative z-[2] grid gap-x-16 gap-y-8 lg:grid-cols-[1.35fr_1fr]">
            <p className="rise text-statement max-w-[14ch]">Senior React Native and React engineer</p>
            <div>
              <p className="rise max-w-[34rem] text-lg text-muted" style={step(1)}>
                For more than 8 years I’ve built software people use at work: expense tools for Expensify,
                precision farming apps for AGCO and, today, enterprise HR apps at SeamlessHR. I’m based in
                Abuja, Nigeria.
              </p>
              <div className="rise mt-8 flex flex-wrap items-center gap-3" style={step(2)}>
                <ButtonLink href="#contact">Get in touch</ButtonLink>
                <ButtonLink href={site.cv} variant="outline">
                  Read my CV
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>

        <section
          id="work"
          aria-labelledby="expensify"
          className="band scroll-mt-10 border-t border-line bg-raised"
        >
          <div className="shell relative z-[2] grid gap-x-16 gap-y-14 lg:grid-cols-[1fr_1.35fr]">
            <div>
              <h2 id="expensify" className="text-section">
                {pullRequests.length} pull requests merged into Expensify
              </h2>
              <p className="mt-7 max-w-[34rem] text-lg">
                Expensify’s app runs on iOS, Android and the web from one React Native codebase. Working on it
                through Callstack, I built its accounting page, QuickBooks Online settings and tax tracking.
              </p>
              <p className="mt-4 max-w-[34rem] text-muted">
                I was also assigned 38 of the project’s issues, all closed now. The code is public, and each
                block is one pull request.
              </p>
              <a
                href="https://github.com/Expensify/App/pulls?q=is%3Apr+author%3Ateneeto+is%3Amerged"
                className="link mt-5 inline-block py-2"
              >
                See them on GitHub
              </a>
            </div>
            <PullRequestChart />
          </div>
        </section>
      </GrainField>

      <OfflineTax />

      <Section id="open-source" title="Open source beyond Expensify">
        <ul className="border-b border-line">
          {contributions.map(({ project, summary, merged, href }) => (
            <li key={href} className="border-t border-line">
              <a href={href} className="group grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[1fr_auto]">
                <h3 className="text-2xl underline decoration-transparent underline-offset-[0.25em] transition-colors group-hover:decoration-accent">
                  {project}
                </h3>
                <p className="text-muted max-sm:order-last sm:pt-1">Merged {merged}</p>
                <p className="max-w-[38rem]">{summary}</p>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <section aria-labelledby="products" className="band border-t border-line">
        <div className="shell">
          <h2 id="products" className="text-section">
            Products I’ve helped build
          </h2>
          <ProductList />
        </div>
      </section>

      <section aria-label="Workshops" className="band border-t border-line bg-raised">
        <p className="shell">
          <span className="reveal text-statement block max-w-[24ch] text-balance">
            I’ve also taught React and app performance in workshops, including sessions for Amazon, General
            Motors and AutoZone.
          </span>
        </p>
      </section>

      <Section id="experience" title="Experience">
        <Experience />
      </Section>

      <Section id="skills" title="What I work with">
        <dl className="border-b border-line">
          {[
            ...skills,
            { label: "Degree", items: "BSc in Computer Science and Informatics, Federal University Otuoke" },
          ].map(({ label, items }) => (
            <div
              key={label}
              className="grid gap-x-8 gap-y-1 border-t border-line py-5 sm:grid-cols-[1fr_2.6fr]"
            >
              <dt className="text-muted">{label}</dt>
              <dd className="text-lg">{items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="contact" title="Get in touch" raised>
        <CopyEmail />
        <p className="mt-16 mb-8 text-lg text-muted">Or leave me a message here.</p>
        <ContactForm />
      </Section>
    </main>
  );
}
