import { jobs } from "@/lib/experience";

export function Experience() {
  return (
    <div className="career relative pl-7 sm:pl-10">
      <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-line" />
      <span aria-hidden className="career-line absolute inset-y-0 left-0 w-px origin-top bg-accent" />
      <ol className="focus-list space-y-14">
        {jobs.map((job) => (
          <li key={job.company}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h3 className="text-[1.75rem]">{job.company}</h3>
              <p className="text-muted tabular-nums">
                {job.start} to {job.end === "Present" ? "now" : job.end}
              </p>
            </div>
            <p className="mt-1.5 text-muted">
              {job.title}, {job.place}
            </p>
            <div className="mt-4 max-w-[44rem] space-y-3">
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
