"use client";

import { useState } from "react";
import cx from "classnames";
import { useFormik } from "formik";
import { useTranslations } from "next-intl";
import { profile, whatsappUrl } from "@/data/profile";
import { ContactForm, contactSchema } from "@/lib/contact";

const initialValues: ContactForm = { fullName: "", email: "", project: "" };
const fields = [
  { name: "fullName", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "project", type: "textarea", autoComplete: "off" }
] as const;

export function Contact() {
  const t = useTranslations("Contact");
  const hero = useTranslations("Hero");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [website, setWebsite] = useState("");

  const form = useFormik({
    initialValues,
    validationSchema: contactSchema,
    onSubmit: async (values, { resetForm }) => {
      setStatus("idle");
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, website })
        });
        if (!response.ok) throw new Error(`Contact API: ${response.status}`);
        resetForm();
        setStatus("success");
      } catch (error) {
        console.error(error);
        setStatus("error");
      }
    }
  });

  const links = [
    { label: "WhatsApp", text: profile.phone, href: whatsappUrl(hero("whatsappText")) },
    { label: "Email", text: profile.email, href: `mailto:${profile.email}` },
    { label: "LinkedIn", text: "Anibal Antonio Rivera", href: profile.linkedin },
    { label: "GitHub", text: "anriverax", href: profile.github }
  ];

  return (
    <section
      id="contact"
      className="rounded-t-4xl bg-cobalt py-16 text-white sm:rounded-t-[4rem] lg:py-24"
    >
      <div className="band grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
        <div>
          <h2 className="heading">{t("title")}</h2>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed">{t("text")}</p>
          <ol className="mt-8 space-y-5">
            {(t.raw("steps") as { title: string; text: string }[]).map((step, index) => (
              <li key={step.title} className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-aqua font-display text-xl font-bold text-ink">
                  {index + 1}
                </span>
                <div>
                  <p className="font-display text-xl font-semibold leading-tight">{step.title}</p>
                  <p className="mt-0.5 leading-snug">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <h3 className="mt-10 text-xl font-semibold">{t("direct")}</h3>
          <dl className="mt-3">
            {links.map(({ label, text, href }) => (
              <div key={label} className="flex min-h-[44px] flex-wrap items-center gap-x-4">
                <dt className="w-24">{label}</dt>
                <dd>
                  <a
                    href={href}
                    className="link inline-flex min-h-[44px] items-center"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {text}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <form
          onSubmit={form.handleSubmit}
          noValidate
          className="rounded-4xl bg-white p-6 text-ink shadow-lift sm:p-10"
        >
          {fields.map(({ name, type, autoComplete }) => {
            const error = form.touched[name] ? form.errors[name] : undefined;
            const Control = type === "textarea" ? "textarea" : "input";

            return (
              <div key={name} className="mb-6">
                <label htmlFor={name} className="mb-2 block font-semibold">
                  {t(name)}
                </label>
                <Control
                  id={name}
                  type={type === "textarea" ? undefined : type}
                  rows={type === "textarea" ? 6 : undefined}
                  autoComplete={autoComplete}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `${name}-error` : undefined}
                  className={cx(
                    "block min-h-[48px] w-full rounded-2xl border-2 bg-sky px-4 py-3 text-base focus:border-cobalt",
                    error ? "border-[#c22f2f]" : "border-[#7d93d6]"
                  )}
                  {...form.getFieldProps(name)}
                />
                {error && (
                  <p id={`${name}-error`} className="mt-2 text-[#b32626]">
                    {t(`errors.${error}`)}
                  </p>
                )}
              </div>
            );
          })}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={form.isSubmitting}
            className="btn w-full bg-sun text-ink hover:bg-cobalt hover:text-white disabled:opacity-70"
          >
            {t(form.isSubmitting ? "sending" : "send")}
          </button>
          <p
            role="status"
            className={cx("mt-4 font-medium empty:hidden", { "text-[#b32626]": status === "error" })}
          >
            {status !== "idle" && t(status)}
          </p>
        </form>
      </div>
    </section>
  );
}
