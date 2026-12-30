"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { profile, technologies } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import type { Job, Study } from "@/types/content";

const heading = "mb-3 border-b border-cobalt/30 pb-1 text-lg font-semibold print:mb-2 print:text-base";

export function Resume() {
  const t = useTranslations("Cv");
  const experience = useTranslations("Experience");
  const about = useTranslations("About");
  const locale = useLocale();
  const jobs = experience.raw("work") as Job[];
  const studies = experience.raw("studies") as Study[];

  return (
    <div className="min-h-screen bg-sky sm:py-10 print:min-h-0 print:bg-white print:py-0">
      <div className="mx-auto flex max-w-[216mm] flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-0 print:hidden">
        <a href={`/${locale}`} className="link inline-flex min-h-[44px] items-center font-semibold">
          {t("home")}
        </a>
        {/* Imprimir desde el navegador genera un PDF con texto real, legible para filtros ATS. */}
        <button
          type="button"
          onClick={() => window.print()}
          className="btn bg-cobalt text-white hover:bg-deep"
        >
          {t("print")}
        </button>
      </div>

      <main className="mx-auto max-w-[216mm] bg-white p-5 text-[15px] leading-relaxed sm:p-12 print:max-w-none print:p-0 print:text-[10pt] print:leading-snug">
        <header className="flex items-start justify-between gap-6">
          <div>
            <h1 className="text-3xl font-semibold leading-tight sm:text-4xl print:text-3xl">
              Anibal A. Rivera
            </h1>
            <p className="mt-1 text-lg">{t("role")}</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
              <li>{t("location")}</li>
              <li>{profile.phone}</li>
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <a href={siteUrl}>{siteUrl.replace("https://", "")}</a>
              </li>
              <li className="break-all">
                <a href={profile.linkedin}>{profile.linkedin.replace("https://www.", "")}</a>
              </li>
            </ul>
          </div>
          <Image
            src="/img/anibal-cv.webp"
            alt=""
            width={96}
            height={96}
            preload
            className="hidden h-24 w-24 shrink-0 rounded-full bg-sky object-cover sm:block print:block"
          />
        </header>

        <section className="mt-7 print:mt-4">
          <h2 className={heading}>{t("profile")}</h2>
          <p>{t("summary")}</p>
        </section>

        <section className="mt-7 print:mt-4">
          <h2 className={heading}>{experience("title")}</h2>
          <ol className="space-y-5 print:space-y-3">
            {jobs.map((job) => (
              <li key={job.years} className="break-inside-avoid">
                <div className="flex flex-wrap justify-between gap-x-6">
                  <h3 className="font-semibold">{job.title}</h3>
                  <p className="tabular-nums">{job.years}</p>
                </div>
                <p>{job.place}</p>
                {job.description.length > 0 && (
                  <ul className="mt-1 list-disc pl-5">
                    {job.description.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-7 break-inside-avoid print:mt-4">
          <h2 className={heading}>{t("skills")}</h2>
          <dl className="space-y-1">
            {(Object.keys(technologies) as (keyof typeof technologies)[]).map((group) => (
              <div key={group}>
                <dt className="inline font-semibold">{about(group)}: </dt>
                <dd className="inline">{technologies[group].join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-7 break-inside-avoid print:mt-4">
          <h2 className={heading}>{experience("education")}</h2>
          <ul className="space-y-2 print:space-y-1">
            {studies.map((study) => (
              <li key={study.years} className="flex flex-wrap justify-between gap-x-6">
                <span>
                  <strong className="font-semibold">{study.title}</strong>, {study.place}
                </span>
                <span className="tabular-nums">{study.years}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-7 break-inside-avoid print:mt-4">
          <h2 className={heading}>{t("languages")}</h2>
          <p>{t("languagesText")}</p>
        </section>
      </main>
    </div>
  );
}
