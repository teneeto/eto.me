import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/header";
import { ProjectRow } from "@/components/project-row";
import { earlierProjects, expensify, projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Apps and open-source libraries Eto Olei has worked on, including Expensify, React Navigation, React Native Paper, Our Haven and Clooza.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <div className="bg-orange">
        <Header current="/projects" />
      </div>
      <main id="main">
        <div className="bg-orange">
          <div className="shell pt-10 pb-14 sm:pt-16 sm:pb-20">
            <h1 className="text-[clamp(2.5rem,6vw,4.75rem)] leading-none">Projects</h1>
            <p className="mt-5 max-w-[40rem] text-xl leading-normal">
              Products I’ve helped build and open-source libraries I’ve contributed to.
            </p>
          </div>
        </div>

        <div className="shell band space-y-16 md:space-y-24">
          <h2 className="sr-only">Products and libraries</h2>
          {[expensify, ...projects].map((project) => (
            <ProjectRow key={project.name} project={project} />
          ))}
        </div>

        <section aria-labelledby="earlier" className="shell pb-[clamp(4rem,9vw,7.5rem)]">
          <h2 id="earlier" className="text-section">
            Earlier work
          </h2>
          <div className="mt-10 grid gap-12 sm:grid-cols-2">
            {earlierProjects.map((project) => (
              <article key={project.name}>
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={846}
                  height={554}
                  sizes="(min-width: 1248px) 540px, (min-width: 640px) 45vw, 90vw"
                  className="h-auto w-full border border-aubergine/15"
                />
                <h3 className="mt-5 text-2xl">{project.name}</h3>
                <p className="mt-1 text-muted">{project.role}</p>
                <p className="mt-3 max-w-[34rem]">{project.summary}</p>
                <p className="mt-3 text-[0.9375rem] text-muted">{project.stack.join(", ")}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
