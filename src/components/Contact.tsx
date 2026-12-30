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
    { label: "GitHub", text: "anriverax", href: profile.github },
    { label: "Messenger", text: "anibal.rivera.3511", href: profile.messenger }
  ];

  return (
    <section id="contact" className="bg-night py-20 text-white lg:py-28">
      <div className="band grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <h2 className="heading">{t("title")}</h2>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-mist">{t("text")}</p>
          <h3 className="mt-10 text-xl font-semibold">{t("direct")}</h3>
          <dl className="mt-3">
            {links.map(({ label, text, href }) => (
              <div key={label} className="flex min-h-[44px] flex-wrap items-center gap-x-4">
                <dt className="w-24 text-mist">{label}</dt>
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

        <form onSubmit={form.handleSubmit} noValidate>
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
                    "block min-h-[48px] w-full rounded-md border bg-dusk px-4 py-3 text-base text-white focus:border-white",
                    error ? "border-coral" : "border-[#6f83bd]"
                  )}
                  {...form.getFieldProps(name)}
                />
                {error && (
                  <p id={`${name}-error`} className="mt-2 text-coral">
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
            className="btn w-full bg-coral text-night hover:bg-white disabled:opacity-70 sm:w-auto"
          >
            {t(form.isSubmitting ? "sending" : "send")}
          </button>
          <p role="status" className={cx("mt-4", { "text-coral": status === "error" })}>
            {status !== "idle" && t(status)}
          </p>
        </form>
      </div>
    </section>
  );
}
