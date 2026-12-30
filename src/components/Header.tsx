"use client";

import { useState } from "react";
import cx from "classnames";
import { useLocale, useTranslations } from "next-intl";
import { profile } from "@/data/profile";

const sections = ["services", "projects", "about", "experience"] as const;

export function Header() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const other = locale === "es" ? "en" : "es";
  const item = "flex min-h-[44px] items-center font-medium text-white hover:text-aqua";

  return (
    <header className="sticky top-0 z-30 bg-cobalt text-white">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:bg-cobalt focus:p-2"
      >
        {t("skip")}
      </a>
      <div className="band flex flex-wrap items-center justify-between lg:h-20">
        <a href="#content" className="flex h-16 items-center font-display text-xl font-bold">
          {profile.name}
        </a>
        <button
          type="button"
          className="min-h-[44px] rounded-full border-2 border-white/40 px-5 font-semibold lg:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {t("menu")}
        </button>
        <nav
          id="menu"
          aria-label={t("label")}
          className={cx("w-full pb-5 lg:flex lg:w-auto lg:items-center lg:gap-8 lg:pb-0", {
            hidden: !open
          })}
        >
          {sections.map((id) => (
            <a key={id} href={`#${id}`} className={item} onClick={() => setOpen(false)}>
              {t(id)}
            </a>
          ))}
          {/* Enlace normal: el middleware cambia el idioma guardado al navegar. */}
          <a href={`/${other}`} hrefLang={other} lang={other} className={item}>
            {t("language")}
          </a>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex min-h-[44px] items-center rounded-full bg-white px-6 font-display font-semibold text-cobalt transition-colors hover:bg-sun hover:text-ink lg:mt-0"
          >
            {t("contact")}
          </a>
        </nav>
      </div>
    </header>
  );
}
