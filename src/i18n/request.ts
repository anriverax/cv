import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";
import type messages from "../messages/es.json";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const file = (await import(`../messages/${locale}.json`)) as { default: typeof messages };

  return { locale, messages: file.default, timeZone: "America/El_Salvador" };
});
