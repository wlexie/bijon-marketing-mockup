import Image from "next/image";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import CaseStudies from "./components/CaseStudies";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Image
        className="dark:invert"
        src="/next.svg"
        alt="Next.js logo"
        width={100}
        height={20}
        priority
      />
      <Header />
      <main className="pt-28">
        <section className="section-container">
          <Hero />
        </section>

        <section id="about" className="section-container">
          <About />
        </section>
        <section id="services" className="section-container">
          <Services />
        </section>

        <section id="cases" className="section-container">
          <CaseStudies />
        </section>

        <section id="pricing" className="section-container">
          <Pricing />
        </section>

        <section id="contact" className="section-container">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}
