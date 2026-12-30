"use client";

import { useEffect, useState } from "react";
import cx from "classnames";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/Icon";
import type { IconName } from "@/data/icons";

const orders = [
  { id: 1048, name: "Lucía M.", total: 42 },
  { id: 1047, name: "Tienda El Roble", total: 185 },
  { id: 1046, name: "Marcos P.", total: 27 },
  { id: 1045, name: "Hotel Mirador", total: 310 }
];
const week = [45, 62, 38, 74, 90, 100, 58];

export function AdminDemo() {
  const t = useTranslations("Services.admin");
  const [delivered, setDelivered] = useState<number[]>([1045]);

  const toggle = (id: number) =>
    setDelivered((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );

  const stats = [
    { label: t("total"), value: orders.length },
    { label: t("pending"), value: orders.length - delivered.length },
    { label: t("sales"), value: `$${orders.reduce((sum, order) => sum + order.total, 0)}` }
  ];

  return (
    <div className="grid flex-1 gap-4 xl:grid-cols-[1.35fr_1fr]">
      <div className="flex flex-col">
        <h3 className="text-2xl font-semibold">{t("greeting")}</h3>
        <dl className="mt-4 grid grid-cols-3 gap-2 sm:gap-3" aria-live="polite">
          {stats.map(({ label, value }) => (
            <div key={label} className="glass flex flex-col-reverse p-3 sm:p-4">
              <dt className="text-sm">{label}</dt>
              <dd className="font-display text-2xl font-bold sm:text-3xl">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm">{t("hint")}</p>
        <ul className="mt-2 flex flex-1 flex-col gap-2">
          {orders.map(({ id, name, total }) => {
            const done = delivered.includes(id);
            return (
              <li key={id} className="flex-1">
                <button
                  type="button"
                  aria-pressed={done}
                  onClick={() => toggle(id)}
                  className="glass flex h-full min-h-[48px] w-full items-center gap-3 px-3 text-left hover:bg-white/20"
                >
                  <span
                    className={cx(
                      "grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-colors",
                      done ? "border-aqua bg-aqua text-ink" : "border-white/60"
                    )}
                  >
                    {done && <Icon name="check" className="h-4 w-4" />}
                  </span>
                  <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
                  <span className="hidden tabular-nums sm:inline">${total}</span>
                  <span className={cx("w-20 text-right text-sm", done ? "text-aqua" : "text-sun")}>
                    {t(done ? "delivered" : "waiting")}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="glass flex flex-col p-4">
        <h4 className="font-display text-lg font-semibold">{t("week")}</h4>
        <div className="mt-4 flex min-h-[9rem] flex-1 items-end gap-2" aria-hidden="true">
          {week.map((value, index) => (
            <div key={index} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
              <div
                className={cx("w-full rounded-t-lg rounded-b", index === 5 ? "bg-sun" : "bg-aqua/80")}
                style={{ height: `${value * 0.85}%` }}
              />
              <span className="text-sm">{t("days")[index]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SiteDemo() {
  const t = useTranslations("Services.site");
  const [phone, setPhone] = useState(false);
  const products = t.raw("products") as string[];

  return (
    <>
      <div className="mx-auto flex rounded-full bg-ink/40 p-1">
        {[false, true].map((option) => (
          <button
            key={String(option)}
            type="button"
            aria-pressed={phone === option}
            onClick={() => setPhone(option)}
            className={cx(
              "min-h-[44px] rounded-full px-5 font-semibold transition-colors",
              phone === option ? "bg-white text-ink" : "hover:bg-white/10"
            )}
          >
            {t(option ? "mobile" : "desktop")}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-1 items-center justify-center">
        <div
          className={cx(
            "overflow-hidden bg-[#fff8ec] text-[#3b2217] shadow-lift transition-all duration-500",
            phone
              ? "w-[13.5rem] rounded-[1.75rem] border-[7px] border-ink"
              : "w-full max-w-2xl rounded-xl"
          )}
        >
          {!phone && (
            <div className="flex gap-1.5 bg-white px-4 py-3" aria-hidden="true">
              {["bg-[#ff7a6b]", "bg-sun", "bg-[#4fd18b]"].map((color) => (
                <span key={color} className={cx("h-3 w-3 rounded-full", color)} />
              ))}
            </div>
          )}
          <div className={cx("bg-[#b5442c] text-white", phone ? "p-4" : "p-5 sm:p-8")}>
            <p className="font-display font-bold">{t("brand")}</p>
            <p
              className={cx(
                "mt-3 max-w-sm font-display font-bold leading-tight",
                phone ? "text-xl" : "text-2xl sm:text-4xl"
              )}
            >
              {t("headline")}
            </p>
            <span className="mt-4 inline-block rounded-full bg-[#ffd98a] px-4 py-2 font-semibold text-[#3b2217]">
              {t("button")}
            </span>
          </div>
          <ul className={cx("grid gap-3 p-4", phone ? "grid-cols-1" : "grid-cols-3")}>
            {products.map((product, index) => (
              <li key={product} className={cx("font-medium", { "flex items-center gap-3": phone })}>
                <span
                  className={cx(
                    "block rounded-lg",
                    phone ? "h-9 w-9" : "mb-2 h-14",
                    ["bg-[#e9b872]", "bg-[#7b4a2e]", "bg-[#8fae7b]"][index]
                  )}
                />
                {product}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

const stepIcons: IconName[] = ["cart", "code", "database", "mail"];

export function ApiDemo() {
  const t = useTranslations("Services.api");
  const steps = t.raw("steps") as string[];
  const [step, setStep] = useState(0);
  const running = step > 0 && step < steps.length;

  useEffect(() => {
    if (!running) return undefined;
    const timer = setTimeout(() => setStep(step + 1), 750);
    return () => clearTimeout(timer);
  }, [running, step]);

  return (
    <div className="flex flex-1 flex-col justify-center gap-8">
      <ol className="relative grid gap-3 xl:grid-cols-4">
        {steps.map((label, index) => {
          const done = index < step;
          return (
            <li
              key={label}
              className={cx(
                "flex items-center gap-4 rounded-2xl border p-4 transition-colors duration-300 xl:flex-col xl:py-8 xl:text-center",
                done ? "border-aqua bg-aqua/20" : "border-white/20 bg-white/10"
              )}
            >
              <span
                className={cx(
                  "grid h-14 w-14 shrink-0 place-items-center rounded-full transition-colors duration-300",
                  done ? "bg-aqua text-ink" : "bg-white/15"
                )}
              >
                <Icon name={done ? "check" : stepIcons[index]} className="h-7 w-7" />
              </span>
              <span className="text-lg font-medium leading-snug">{label}</span>
            </li>
          );
        })}
      </ol>
      <button
        type="button"
        disabled={running}
        onClick={() => setStep(1)}
        className="btn self-center bg-sun text-ink hover:bg-white disabled:opacity-60"
      >
        {t(step === steps.length ? "again" : "send")}
      </button>
    </div>
  );
}

const customers = ["Lucía Méndez", "Hotel Mirador", "Marcos Pineda", "Tienda El Roble"];

export function ImproveDemo() {
  const t = useTranslations("Services.improve");
  const [split, setSplit] = useState(50);

  return (
    <div className="flex flex-1 flex-col">
      <div className="relative min-h-[19rem] flex-1 overflow-hidden rounded-xl text-ink">
        {/* Antes */}
        <div
          className="absolute inset-0 bg-[#c9c9c4] p-4 font-[Tahoma,Verdana,sans-serif] text-[#222]"
          aria-hidden="true"
        >
          <p className="bg-[#3a4f7a] px-2 py-1 text-right text-white">{t("customers")}</p>
          <table className="mt-3 w-full border-collapse bg-white text-right">
            <tbody>
              {customers.map((name, index) => (
                <tr key={name}>
                  <td className="border border-[#888] px-2 py-1.5 text-left">{index + 1}</td>
                  <td className="border border-[#888] px-2 py-1.5">{name.toUpperCase()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Despues */}
        <div
          className="absolute inset-0 bg-white p-4 sm:p-6"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          aria-hidden="true"
        >
          <p className="font-display text-2xl font-bold">{t("customers")}</p>
          <p className="mt-3 flex items-center gap-2 rounded-full bg-sky px-4 py-2">
            <Icon name="search" className="h-5 w-5 text-cobalt" />
            {t("search")}
          </p>
          <ul className="mt-3">
            {customers.map((name, index) => (
              <li key={name} className="flex items-center gap-3 py-1.5">
                <span
                  className={cx(
                    "grid h-9 w-9 place-items-center rounded-full font-display font-bold",
                    ["bg-foam", "bg-cream", "bg-lilac", "bg-sky"][index]
                  )}
                >
                  {name[0]}
                </span>
                <span className="font-medium">{name}</span>
                <span className="ml-auto rounded-full bg-foam px-3 py-0.5 text-sm">{t("active")}</span>
              </li>
            ))}
          </ul>
        </div>
        <span className="absolute inset-y-0 w-1 -translate-x-1/2 bg-sun" style={{ left: `${split}%` }} />
      </div>
      <label className="mt-4 flex items-center gap-4 font-semibold">
        <span>{t("after")}</span>
        <input
          type="range"
          min={4}
          max={96}
          value={split}
          aria-label={t("slider")}
          onChange={(event) => setSplit(Number(event.target.value))}
          className="h-11 flex-1 accent-sun"
        />
        <span>{t("before")}</span>
      </label>
    </div>
  );
}
