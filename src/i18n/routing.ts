import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "es"],
  defaultLocale: "en",
  // Ingles en "/", espanol en "/es".
  localePrefix: "as-needed"
});
