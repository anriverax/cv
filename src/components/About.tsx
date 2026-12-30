"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

export function About() {
  const t = useTranslations("About");
  const locale = useLocale();

  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="band grid items-center gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-16">
        <Image
          src="/img/profile2.png"
          alt={t("photo")}
          width={433}
          height={577}
          sizes="(min-width: 768px) 38vw, 100vw"
          className="aspect-[4/5] w-full max-w-md rounded-lg object-cover"
        />
        <div>
          <h2 className="heading">{t("title")}</h2>
          <p className="mt-6 max-w-[38rem] text-lg leading-relaxed">{t("one")}</p>
          <p className="mt-4 max-w-[38rem] text-lg leading-relaxed">{t("two")}</p>
          <a href={`/${locale}/cv`} className="btn mt-8 bg-night text-white hover:bg-dusk">
            {t("cv")}
          </a>
        </div>
      </div>
    </section>
  );
}
