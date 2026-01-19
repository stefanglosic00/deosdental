import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PromoBanner from "@/components/PromoBanner";

import HeroPremium from "@/components/HeroPremium";
import AboutSection from "@/components/AboutSection";
import ThreeStep from "@/components/ThreeStep";
import TreatmentsSection from "@/components/TreatmentsSection";
import WhyChoose from "@/components/WhyChoose";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import ContactSection from "@/components/ContactSection";

export default function Page() {
  return (
    <>
      <PromoBanner />
      <Header />
      <main>
        <HeroPremium />
        <ThreeStep />
        <AboutSection />
        <TreatmentsSection />
        <Testimonials />
        <WhyChoose />
        <FAQ />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
