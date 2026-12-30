"use client";

import { useTranslations } from "next-intl";
import type { Job } from "@/types/content";

export function Experience() {
  const t = useTranslations("Experience");
  const jobs = t.raw("work") as Job[];

  return (
    <section id="experience" className="bg-ice py-20 lg:py-28">
      <div className="band">
        <h2 className="heading">{t("title")}</h2>
        <ol className="mt-10 divide-y divide-mist">
          {jobs.map((job) => (
            <li key={job.years} className="grid gap-x-10 gap-y-3 py-8 md:grid-cols-[1fr_1.4fr]">
              <div>
                <h3 className="text-xl font-semibold leading-snug">{job.title}</h3>
                <p className="mt-1">{job.place}</p>
                <p className="mt-1 tabular-nums">{job.years}</p>
              </div>
              <ul className="list-disc space-y-2 pl-5 leading-relaxed">
                {job.description.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
