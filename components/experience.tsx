import { jobs } from "@/lib/experience";

export function Experience() {
  return (
    <div className="career relative pl-7 sm:pl-10">
      <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-line" />
      <span aria-hidden className="career-line absolute inset-y-0 left-0 w-px origin-top bg-accent" />
      <ol className="focus-list space-y-14 lg:space-y-20">
        {jobs.map((job) => (
          <li key={job.company} className="grid gap-x-14 gap-y-4 lg:grid-cols-[1fr_1.55fr]">
            <div>
              <h3 className="text-[1.75rem]">{job.company}</h3>
              <p className="mt-2">{job.title}</p>
              <p className="text-muted">
                {job.start} to {job.end === "Present" ? "now" : job.end}
              </p>
              <p className="text-muted">{job.place}</p>
            </div>
            <div className="max-w-[44rem] space-y-4 lg:pt-1.5 lg:text-lg">
              {job.points.map((point) => (
                <p key={point}>{point}</p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
