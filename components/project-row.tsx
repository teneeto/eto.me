import Image from "next/image";
import type { Project } from "@/lib/projects";
import { ProjectLinks } from "./project-links";

export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="reveal grid gap-x-14 gap-y-7 border-t border-line pt-8 lg:grid-cols-[1fr_1.55fr] lg:pt-10">
      <div className="flex flex-col">
        <h3 className="text-[2rem] lg:text-[2.5rem]">{project.name}</h3>
        <p className="mt-2 text-muted">{project.role}</p>
        <p className="mt-5 max-w-[34rem]">{project.summary}</p>
        <p className="mt-4 text-[0.9375rem] text-muted">{project.stack.join(", ")}</p>
        <div className="mt-4 lg:mt-auto lg:pt-6">
          <ProjectLinks project={project} />
        </div>
      </div>
      <div className="shot max-lg:order-first">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1280}
          height={726}
          sizes="(min-width: 1312px) 730px, (min-width: 1024px) 56vw, 92vw"
          className="h-auto w-full"
        />
      </div>
    </article>
  );
}
