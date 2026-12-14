import { About } from "@/components/About";
import { Articles } from "@/components/Articles";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo" className="mx-auto max-w-3xl px-5">
        <Hero />
        <Projects />
        <Experience />
        <Articles />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
