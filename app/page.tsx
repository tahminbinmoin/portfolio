import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import { About, Services, Experience, Faq, Contact, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Experience />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
