import { notFound } from "next/navigation";
import { About } from "@/components/About";
import { Articles } from "@/components/Articles";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { getSite } from "@/content";
import { isLocale } from "@/i18n/config";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const site = getSite(lang);

  return (
    <>
      <Header site={site} />
      <main id="conteudo" className="mx-auto max-w-3xl px-5">
        <Hero site={site} />
        <Projects site={site} />
        <Experience site={site} />
        <Articles site={site} />
        <About site={site} />
        <Contact site={site} />
      </main>
      <Footer site={site} />
    </>
  );
}
