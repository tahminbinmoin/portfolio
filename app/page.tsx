import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Partner from "@/components/Partner";
import { About, Categories, Faq, Footer, BottomNav } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Marquee />
        <About />
        <Categories />
        <Services />
        <Work />
        <Faq />
        <Partner />
      </main>
      <Footer />
      <BottomNav />
    </>
  );
}
