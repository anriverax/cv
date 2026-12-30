"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { tools } from "@/data/profile";

export function About() {
  const t = useTranslations("About");
  const locale = useLocale();

  return (
    <section id="about" className="rounded-4xl bg-sky py-20 sm:rounded-[4rem] lg:py-28">
      <div className="band">
        <div className="grid items-center gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20">
          <div className="relative mx-auto w-full max-w-[20rem] pb-4 pr-4">
            <div className="absolute inset-0 left-4 top-4 rounded-full border-[5px] border-aqua" />
            <Image
              src="/img/anibal-cafe.webp"
              alt={t("photo")}
              width={433}
              height={577}
              sizes="320px"
              className="relative aspect-[3/4.4] w-full rounded-full object-cover"
            />
          </div>
          <div>
            <h2 className="heading">{t("title")}</h2>
            <p className="mt-6 max-w-[38rem] text-lg leading-relaxed sm:text-xl">{t("one")}</p>
            <p className="mt-4 max-w-[38rem] text-lg leading-relaxed sm:text-xl">{t("two")}</p>
            <a href={`/${locale}/cv`} className="btn mt-8 bg-cobalt text-white hover:bg-deep">
              {t("cv")}
            </a>
          </div>
        </div>

        <h3 className="mt-20 text-center text-2xl font-bold sm:text-3xl">{t("stack")}</h3>
        <ul className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6 lg:gap-4">
          {tools.map(({ name, logo }) => (
            <li
              key={name}
              className="flex flex-col items-center gap-3 rounded-3xl bg-white px-2 py-5 text-center font-medium"
            >
              <Image
                src={`/img/skills/${logo}.png`}
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 object-contain"
              />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
