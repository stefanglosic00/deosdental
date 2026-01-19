import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";
import FAQ from "@/components/FAQ";

export const metadata = {
  title: "Contact | Deos Dental",
  description: "Programări, întrebări și informații de contact. Răspundem rapid cu o confirmare.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          kicker="Contact"
          title="Programează-te fără bătăi de cap."
          subtitle="Telefon, WhatsApp sau formular. Alege varianta comodă și revenim rapid cu o confirmare."
          bgImage="/optimized_a-modern-dental-clinic-with-a-microscope-for-treat-2026-01-08-08-15-09-utc.jpg"
        />

        {/* Contact + form */}
        <ContactSection />

        {/* FAQ is helpful on this page too */}
        <FAQ />

        <Footer />
      </main>
    </>
  );
}
