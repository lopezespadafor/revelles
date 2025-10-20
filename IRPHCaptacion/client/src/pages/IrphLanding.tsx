import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ContactForm } from "@/components/ContactForm";
import { WhyReclaim } from "@/components/WhyReclaim";
import { Calculator } from "@/components/Calculator";
import { FAQ } from "@/components/FAQ";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";

export default function IrphLanding() {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead />
      <Header />
      <main>
        <Hero />
        <ContactForm />
        <WhyReclaim />
        <Calculator />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
