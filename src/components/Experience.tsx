import cx from "classnames";
import { useTranslations } from "next-intl";
import type { Job } from "@/types/content";

const tints = ["bg-foam", "bg-lilac", "bg-cream", "bg-sky"];

export function Experience() {
  const t = useTranslations("Experience");
  const jobs = t.raw("work") as Job[];

  return (
    <section id="experience" className="py-20 lg:py-28">
      <div className="band">
        <h2 className="heading text-center">{t("title")}</h2>
        <ol className="mt-10 grid gap-6 lg:grid-cols-2">
          {jobs.map((job, index) => (
            <li
              key={job.years}
              className={cx("rounded-4xl p-6 sm:p-9", tints[index % tints.length], {
                "lg:col-span-2": index === jobs.length - 1 && jobs.length % 2 === 1
              })}
            >
              <p className="inline-block rounded-full bg-white px-4 py-1 font-semibold tabular-nums">
                {job.years}
              </p>
              <h3 className="mt-4 text-2xl font-bold leading-tight">{job.title}</h3>
              <p className="mt-1 text-lg font-medium">{job.place}</p>
              {job.description.length > 0 && (
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed marker:text-cobalt">
                  {job.description.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
