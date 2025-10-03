import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Features from "@/components/sections/Features";
import Comparison from "@/components/sections/Comparison";
import ProcessInfographic from "@/components/sections/ProcessInfographic";
import PricingComparison from "@/components/sections/PricingComparison";
import Portfolio from "@/components/sections/Portfolio";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";
import HowItWorks from "@/components/sections/HowItWorks";
import FAQ from "@/components/sections/FAQ";
import QualityAssurance from "@/components/sections/QualityAssurance";
import AccountManagement from "@/components/sections/AccountManagement";
import DeliveryInfo from "@/components/sections/DeliveryInfo";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Comparison />
        <ProcessInfographic />
        <HowItWorks />
        <Services />
        <Features />
        <PricingComparison />
        <QualityAssurance />
        <Portfolio />
        <AccountManagement />
        <DeliveryInfo />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
