import type { Metadata } from "next";
import { Resume } from "@/components/cv/Resume";
import { getMessages } from "@/lib/messages";

export async function generateMetadata({ params }: { params: { locate: string } }): Promise<Metadata> {
  const messages = await getMessages(params.locate);
  return { title: messages?.Meta.cvTitle, alternates: { languages: { en: "/cv", es: "/es/cv" } } };
}

export default function CvPage() {
  return <Resume />;
}
