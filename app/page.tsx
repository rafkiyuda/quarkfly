import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Story } from "@/components/story";
import { Services } from "@/components/services";
import { Process } from "@/components/process";
import { Values } from "@/components/values";
import { About } from "@/components/about";
import { Proof } from "@/components/proof";
import { Faq } from "@/components/faq";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Story />
        <Services />
        <Process />
        <Values />
        <About />
        <Proof />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
