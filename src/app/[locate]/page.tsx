import type { Metadata } from "next";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Header } from "@/components/Header";
import { Hero } from "@/components/hero/Hero";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/services/Services";

export const metadata: Metadata = {
  alternates: { languages: { en: "/", es: "/es" } }
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="content">
        <Hero />
        <Services />
        <Projects />
        <About />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
