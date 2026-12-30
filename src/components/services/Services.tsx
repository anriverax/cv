"use client";

import { useState } from "react";
import cx from "classnames";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/Icon";
import type { IconName } from "@/data/icons";
import { AdminDemo, ApiDemo, ImproveDemo, SiteDemo } from "./demos";

const services = [
  { id: "admin", icon: "chart", Demo: AdminDemo },
  { id: "site", icon: "globe", Demo: SiteDemo },
  { id: "api", icon: "link", Demo: ApiDemo },
  { id: "improve", icon: "sparkle", Demo: ImproveDemo }
] as const satisfies readonly { id: string; icon: IconName; Demo: () => React.ReactElement }[];

export function Services() {
  const t = useTranslations("Services");
  const [selected, setSelected] = useState<(typeof services)[number]["id"]>("admin");
  const { Demo } = services.find(({ id }) => id === selected) ?? services[0];

  return (
    <section id="services" className="pb-20 pt-32 sm:pt-40 lg:pb-28">
      <div className="band">
        <div className="text-center">
          <h2 className="heading">{t("title")}</h2>
          <p className="mt-4 text-lg">{t("text")}</p>
        </div>

        <div className="mt-10 rounded-4xl bg-[linear-gradient(125deg,#1230a0_0%,#1b45d1_48%,#1389c9_100%)] p-3 text-white shadow-lift sm:rounded-5xl sm:p-6 lg:grid lg:grid-cols-[21rem_minmax(0,1fr)] lg:gap-6">
          <div className="grid grid-cols-2 gap-2 lg:flex lg:flex-col lg:gap-3">
            {services.map(({ id, icon }) => {
              const active = id === selected;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(id)}
                  className={cx(
                    "flex flex-col justify-start rounded-2xl border p-4 text-left lg:justify-center transition-colors sm:p-5 lg:flex-1",
                    active
                      ? "border-white bg-white text-ink"
                      : "border-white/20 bg-white/10 hover:bg-white/20"
                  )}
                >
                  <span className="flex flex-col gap-2 font-display text-lg font-semibold leading-tight sm:flex-row sm:items-center sm:gap-3 sm:text-xl">
                    <Icon
                      name={icon}
                      className={cx("h-7 w-7 shrink-0", active ? "text-cobalt" : "text-aqua")}
                    />
                    {t(`items.${id}.title`)}
                  </span>
                  <span className="mt-2 hidden leading-relaxed lg:block">
                    {t(`items.${id}.description`)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-col lg:mt-0">
            <p className="px-2 pb-4 pt-2 leading-relaxed lg:hidden">
              {t(`items.${selected}.description`)}
            </p>
            <div className="glass flex min-h-[27rem] flex-1 flex-col p-4 sm:p-6">
              <div key={selected} className="demo flex flex-1 flex-col">
                <Demo />
              </div>
            </div>
            <p className="px-2 pt-3 text-sm">{t("note")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
