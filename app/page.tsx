import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/button-link";
import { ContactForm } from "@/components/contact-form";
import { OfflineTax } from "@/components/offline-tax";
import { Experience } from "@/components/experience";
import { GrainField } from "@/components/grain-field";
import { Portrait } from "@/components/portrait";
import { ProjectLinks } from "@/components/project-links";
import { ProjectRow } from "@/components/project-row";
import { PullRequestChart } from "@/components/pull-request-chart";
import { expensify, projects } from "@/lib/projects";
import { pullRequests } from "@/lib/pull-requests";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const featured = projects.filter(({ name }) => ["React Navigation", "Our Haven", "Clooza"].includes(name));

const step = (order: number) => ({ "--step": order }) as CSSProperties;

export default function HomePage() {
  return (
    <main id="main">
      <GrainField>
        <section
          aria-labelledby="intro"
          className="lg:grid lg:min-h-[min(52rem,calc(100svh-4rem))] lg:grid-cols-[1.45fr_1fr]"
        >
          <div className="relative z-[2] flex flex-col justify-center px-[clamp(1.25rem,5vw,4rem)] py-14 lg:py-16 lg:pl-[max(4rem,calc((100vw-82rem)/2+4rem))]">
            <h1 id="intro" className="rise text-title max-w-[11ch]">
              Senior React Native and React engineer
            </h1>
            <p className="rise mt-8 max-w-[36rem] text-xl leading-normal text-muted" style={step(1)}>
              I’m Eto Olei, based in Abuja, Nigeria. For more than 8 years I’ve built software people use at
              work: expense tools for Expensify, precision farming apps for AGCO and, today, enterprise HR
              apps at SeamlessHR.
            </p>
            <div className="rise mt-10 flex flex-wrap gap-3" style={step(2)}>
              <ButtonLink href="#contact">Get in touch</ButtonLink>
              <ButtonLink href={site.cv} variant="outline">
                Read my CV
              </ButtonLink>
            </div>
            <ul className="rise mt-7 flex gap-x-6" style={step(3)}>
              {site.social.slice(0, 2).map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="link inline-block py-2">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <Portrait className="h-[26rem] sm:h-[34rem] lg:h-auto" />
        </section>
        <section aria-labelledby="expensify" className="band bg-raised">
          <div className="shell relative z-[2] grid gap-x-16 gap-y-14 lg:grid-cols-[1fr_1.35fr]">
            <div>
              <h2 id="expensify" className="text-section">
                {pullRequests.length} pull requests merged into Expensify
              </h2>
              <p className="mt-7 max-w-[34rem] text-lg">{expensify.summary}</p>
              <p className="mt-4 max-w-[34rem] text-muted">
                The app is open source, so you can read the code yourself. Each block is one pull request.
              </p>
              <div className="mt-5">
                <ProjectLinks project={expensify} />
              </div>
            </div>
            <PullRequestChart />
          </div>
        </section>
      </GrainField>

      <OfflineTax />

      <section aria-labelledby="work" className="band">
        <div className="shell">
          <h2 id="work" className="text-section">
            Selected work
          </h2>
          <div className="mt-14 space-y-20 lg:space-y-28">
            {featured.map((project) => (
              <ProjectRow key={project.name} project={project} />
            ))}
          </div>
          <Link href="/projects" className="link mt-14 inline-block py-2 text-lg">
            See all projects
          </Link>
        </div>
      </section>

      <section aria-labelledby="experience" className="shell">
        <h2 id="experience" className="text-section mb-14">
          Experience
        </h2>
        <Experience />
      </section>

      <section aria-label="Workshops" className="shell band">
        <p className="reveal max-w-[24ch] text-section leading-[1.08] font-medium text-balance">
          I’ve also taught React and app performance in workshops, including sessions for Amazon, General
          Motors and AutoZone.
        </p>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="band scroll-mt-16 bg-raised">
        <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <h2 id="contact-title" className="text-section">
              Get in touch
            </h2>
            <p className="mt-6 max-w-[28rem] text-lg text-muted">
              Write to me about a role, a project or a talk. You can also email me directly.
            </p>
            <a href={`mailto:${site.email}`} className="link mt-4 inline-block py-2 text-lg">
              {site.email}
            </a>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
