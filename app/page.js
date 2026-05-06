import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <section id="home"><Hero /></section>
      <section id="services" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}><Services /></section>
      <section id="about" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}><About /></section>
      <section id="portfolio" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}><Portfolio /></section>
      <section id="contact" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}><Contact /></section>
      <Footer />
    </>
  );
}
