import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Memberships from "@/components/Memberships";
import About from "@/components/About";
import Tools from "@/components/Tools";
import Software from "@/components/Software";
import Approach from "@/components/Approach";
import Offices from "@/components/Offices";
import FAQ from "@/components/FAQ";
import ConsultationBand from "@/components/ConsultationBand";
import ContactGetStarted from "@/components/ContactGetStarted";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Memberships />
        <About />
        <Tools />
        <Software />
        <Approach />
        <Offices />
        <FAQ />
        <ConsultationBand />
        <ContactGetStarted />
      </main>
      <Footer />
    </>
  );
}
