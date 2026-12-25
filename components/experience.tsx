import { jobs } from "@/lib/experience";

export function Experience() {
  return (
    <ol className="border-t-2 border-aubergine">
      {jobs.map((job) => (
        <li
          key={job.company}
          className="grid gap-x-10 gap-y-3 border-b border-aubergine/20 py-8 md:grid-cols-[1fr_1.6fr] md:py-10"
        >
          <div>
            <h3 className="text-2xl">{job.company}</h3>
            <p className="mt-2 font-semibold">{job.title}</p>
            <p className="text-muted">
              {job.start} to {job.end === "Present" ? "now" : job.end}
            </p>
            <p className="text-muted">{job.place}</p>
          </div>
          <div className="max-w-[42rem] space-y-3">
            {job.points.map((point) => (
              <p key={point}>{point}</p>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}
