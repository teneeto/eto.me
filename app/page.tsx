import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { ContactForm } from "@/components/contact-form";
import { Experience } from "@/components/experience";
import { Header } from "@/components/header";
import { ProjectLinks } from "@/components/project-links";
import { ProjectRow } from "@/components/project-row";
import { PullRequestChart } from "@/components/pull-request-chart";
import { expensify, projects } from "@/lib/projects";
import { pullRequests } from "@/lib/pull-requests";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const featured = projects.filter(({ name }) => ["React Navigation", "Our Haven", "Clooza"].includes(name));

export default function HomePage() {
  return (
    <>
      <div className="bg-orange">
        <Header />
      </div>
      <main id="main">
        <div className="bg-orange">
          <div className="shell grid gap-10 pt-6 lg:min-h-[38rem] lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            <div className="self-center lg:pb-20">
              <h1 className="text-[clamp(2.5rem,6vw,4.75rem)] leading-none">
                I build mobile and web apps with React Native and React
              </h1>
              <p className="mt-6 max-w-[36rem] text-xl leading-normal">
                I’m Eto, a senior software engineer in Abuja, Nigeria. In more than 8 years I’ve worked on
                expense software, precision farming tools and a crypto wallet. Today I build enterprise HR
                apps at SeamlessHR.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="#contact">Get in touch</ButtonLink>
                <ButtonLink href={site.cv} variant="outline">
                  Read my CV
                </ButtonLink>
              </div>
            </div>
            <Image
              src="eto-portrait"
              alt="Eto smiling in a black and cream striped polo shirt, in front of two framed prints"
              width={1280}
              height={1707}
              priority
              sizes="(min-width: 1024px) 460px, 90vw"
              className="aspect-[4/5] w-full self-end object-cover object-[35%_80%] sm:max-lg:aspect-[3/2] sm:max-lg:object-[35%_55%]"
            />
          </div>
        </div>

        <section aria-labelledby="expensify" className="band bg-aubergine text-paper">
          <div className="shell">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
              <div>
                <h2 id="expensify" className="text-section">
                  {pullRequests.length} pull requests merged into Expensify
                </h2>
                <p className="mt-6 max-w-[36rem]">{expensify.summary}</p>
                <p className="mt-4 max-w-[36rem] text-lilac">
                  The app is open source, so you can read the code. Each block is one pull request.
                </p>
                <div className="mt-4">
                  <ProjectLinks project={expensify} />
                </div>
              </div>
              <PullRequestChart />
            </div>
          </div>
        </section>

        <section aria-labelledby="projects" className="band">
          <div className="shell">
            <h2 id="projects" className="text-section">
              Other things I’ve worked on
            </h2>
            <div className="mt-12 space-y-16 md:space-y-24">
              {featured.map((project) => (
                <ProjectRow key={project.name} project={project} />
              ))}
            </div>
            <Link href="/projects" className="link mt-14 inline-block py-2 text-xl font-semibold">
              See all projects
            </Link>
          </div>
        </section>

        <section aria-labelledby="experience" className="shell pb-[clamp(4rem,9vw,7.5rem)]">
          <h2 id="experience" className="text-section mb-10">
            Where I’ve worked
          </h2>
          <Experience />
        </section>

        <section id="contact" aria-labelledby="contact-title" className="band bg-orange">
          <div className="shell grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
            <div>
              <h2 id="contact-title" className="text-section">
                Send me a message
              </h2>
              <p className="mt-6 max-w-[32rem]">
                Write to me about a role, a project, a talk or an open-source idea. You can also email me
                directly.
              </p>
              <a href={`mailto:${site.email}`} className="link mt-4 inline-block py-2 text-lg font-semibold">
                {site.email}
              </a>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
    </>
  );
}
