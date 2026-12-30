"use client";

import { useTranslations } from "next-intl";
import { whatsappUrl } from "@/data/profile";
import { Stack3D } from "./Stack3D";

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="overflow-hidden bg-night text-white">
      <div className="band grid items-center gap-6 pb-12 pt-8 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:py-0">
        <div>
          <h1 className="text-[2.15rem] font-semibold leading-[1.06] tracking-tight sm:text-5xl xl:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-mist">{t("text")}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#contact" className="btn bg-coral text-night hover:bg-white">
              {t("cta")}
            </a>
            <a
              href={whatsappUrl(t("whatsappText"))}
              target="_blank"
              rel="noreferrer"
              className="link inline-flex min-h-[44px] items-center font-semibold"
            >
              {t("whatsapp")}
            </a>
          </div>
        </div>
        <Stack3D labels={[t("ui"), t("api"), t("data")]} />
      </div>
    </section>
  );
}
