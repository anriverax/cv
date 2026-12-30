import "./globals.scss";
import type { Metadata } from "next";
import { Caveat, Figtree, Outfit } from "next/font/google";
import { notFound } from "next/navigation";
import { AbstractIntlMessages, NextIntlClientProvider } from "next-intl";
import { Analytics } from "@vercel/analytics/react";
import { getMessages, locales } from "@/lib/messages";

const display = Outfit({ subsets: ["latin"], variable: "--font-display" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });
const hand = Caveat({ subsets: ["latin"], weight: "700", preload: false, variable: "--font-hand" });

interface Params {
  params: { locate: string };
}

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");

export function generateStaticParams() {
  return locales.map((locate) => ({ locate }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const messages = await getMessages(params.locate);
  if (!messages) return {};
  const { title, description } = messages.Meta;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
    openGraph: {
      title,
      description,
      type: "website",
      locale: params.locate,
      images: [{ url: `/img/og-${params.locate}.png`, width: 1200, height: 630 }]
    },
    twitter: { card: "summary_large_image" }
  };
}

export default async function RootLayout({ children, params }: Params & { children: React.ReactNode }) {
  const messages = await getMessages(params.locate);
  if (!messages) notFound();

  return (
    <html lang={params.locate}>
      <body className={`${display.variable} ${body.variable} ${hand.variable}`}>
        <NextIntlClientProvider
          locale={params.locate}
          messages={messages as unknown as AbstractIntlMessages}
        >
          {children}
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
