import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Resume } from "@/components/cv/Resume";

interface Params {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return { title: t("cvTitle"), alternates: { languages: { en: "/cv", es: "/es/cv" } } };
}

export default async function CvPage({ params }: Params) {
  setRequestLocale((await params).locale);
  return <Resume />;
}
