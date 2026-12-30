import type es from "../messages/es.json";

export const locales = ["en", "es"];

export async function getMessages(locale: string): Promise<typeof es | null> {
  if (!locales.includes(locale)) return null;
  return ((await import(`../messages/${locale}.json`)) as { default: typeof es }).default;
}
