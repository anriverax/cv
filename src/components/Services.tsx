"use client";

import { useTranslations } from "next-intl";
import { technologies } from "@/data/profile";
import type { Service } from "@/types/content";

export function Services() {
  const t = useTranslations("Services");
  const services = t.raw("items") as Service[];

  return (
    <section id="services" className="bg-ice py-20 lg:py-28">
      <div className="band">
        <h2 className="heading max-w-3xl">{t("title")}</h2>
        <ul className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {services.map((service) => (
            <li key={service.title}>
              <h3 className="text-2xl font-semibold">{service.title}</h3>
              <p className="mt-2 max-w-[34rem] text-lg leading-relaxed">{service.description}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-20 text-2xl font-semibold">{t("stack")}</h3>
        <dl className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(technologies) as (keyof typeof technologies)[]).map((group) => (
            <div key={group}>
              <dt className="font-semibold">{t(group)}</dt>
              <dd className="mt-1 leading-relaxed">{technologies[group].join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
