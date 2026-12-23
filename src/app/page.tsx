import { CalculatorsSection } from "@/components/sections/calculators-section";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Partners } from "@/components/sections/partners";
import { Process } from "@/components/sections/process";
import { Reviews } from "@/components/sections/reviews";
import { Team } from "@/components/sections/team";
import { Services } from "@/components/sections/services";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <CalculatorsSection />
        <Process />
        <Team />
        <Reviews />
        <Faq />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
