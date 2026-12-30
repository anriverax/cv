"use client";

import { useTranslations } from "next-intl";
import { Icon } from "@/components/Icon";
import { whatsappUrl } from "@/data/profile";
import { Orbit } from "./Orbit";

interface Fact {
  value: string;
  label: string;
}

/** Borde inferior: tres capas del mismo contorno, con la pestana central. */
const edge = "M0 0H1440V34H890C830 34 810 96 720 96S610 34 550 34H0Z";

export function Hero() {
  const t = useTranslations("Hero");
  const facts = t.raw("facts") as Fact[];

  return (
    <section className="relative bg-cobalt text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_52%,#3f7bff_0%,transparent_33%)]" />
      <div className="band relative grid items-center gap-8 pb-10 pt-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:pb-8 lg:pt-6">
        <div>
          <p className="flex items-end gap-3 font-hand text-4xl leading-none text-aqua sm:text-5xl">
            {t("hello")}
            <svg viewBox="0 0 90 40" className="h-9 w-20" fill="none" aria-hidden="true">
              <path
                d="M4 30C22 6 52 2 80 20M80 20 66 17M80 20l-3-14"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </p>
          <h1 className="mt-4 text-[2.6rem] font-extrabold leading-[1.03] tracking-tight sm:text-6xl xl:text-[4.25rem]">
            <span className="block">{t("title")}</span>
            <span className="block text-sun">{t("title2")}</span>
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed sm:text-xl">{t("text")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn bg-sun text-ink hover:bg-white">
              {t("cta")}
            </a>
            <a
              href={whatsappUrl(t("whatsappText"))}
              target="_blank"
              rel="noreferrer"
              className="btn border-2 border-white/60 hover:border-white hover:bg-white hover:text-cobalt"
            >
              {t("whatsapp")}
            </a>
          </div>
          <dl className="mt-10 grid max-w-[36rem] grid-cols-3 divide-x divide-white/30">
            {facts.map((fact, index) => (
              <div key={fact.value} className={index ? "pl-4 sm:pl-6" : "pr-3"}>
                <dt className="sr-only">{fact.label}</dt>
                <dd className="font-display text-2xl font-bold sm:text-3xl">{fact.value}</dd>
                <dd aria-hidden="true" className="mt-1 text-sm leading-snug sm:text-base">
                  {fact.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <Orbit alt={t("photo")} />
      </div>
      <div className="absolute inset-x-0 top-[calc(100%-1px)] z-10 h-[76px] overflow-hidden sm:h-[96px]">
        <svg
          viewBox="0 0 1440 124"
          preserveAspectRatio="none"
          className="absolute left-1/2 h-full w-full min-w-[900px] -translate-x-1/2"
          aria-hidden="true"
        >
          <path d={edge} transform="translate(0 26)" fill="#c9d9ff" />
          <path d={edge} transform="translate(0 13)" fill="#7fa2ff" />
          <path d={edge} fill="#1b45d1" />
        </svg>
        <a
          href="#services"
          aria-label={t("next")}
          className="absolute left-1/2 top-0 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full hover:bg-white/15 sm:top-1"
        >
          <Icon name="down" className="h-7 w-7" />
        </a>
      </div>
    </section>
  );
}
