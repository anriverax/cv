"use client";

import { useState } from "react";
import cx from "classnames";
import { useLocale, useTranslations } from "next-intl";
import { profile } from "@/data/profile";

const sections = ["projects", "services", "about", "experience", "contact"] as const;

export function Header() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const other = locale === "es" ? "en" : "es";

  return (
    <header className="sticky top-0 z-20 bg-night text-white">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-night focus:p-2"
      >
        {t("skip")}
      </a>
      <div className="band flex flex-wrap items-center justify-between lg:h-16">
        <a href="#content" className="flex h-16 items-center font-semibold">
          {profile.name}
        </a>
        <button
          type="button"
          className="h-11 px-2 font-semibold lg:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {t("menu")}
        </button>
        <nav
          id="menu"
          aria-label={t("label")}
          className={cx("w-full pb-5 lg:flex lg:w-auto lg:items-center lg:gap-7 lg:pb-0", {
            hidden: !open
          })}
        >
          {sections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="flex min-h-[44px] items-center text-mist hover:text-white"
              onClick={() => setOpen(false)}
            >
              {t(id)}
            </a>
          ))}
          {/* Enlace normal: el middleware cambia el idioma guardado al navegar. */}
          <a
            href={`/${other}`}
            hrefLang={other}
            lang={other}
            className="link flex min-h-[44px] items-center"
          >
            {t("language")}
          </a>
        </nav>
      </div>
    </header>
  );
}
