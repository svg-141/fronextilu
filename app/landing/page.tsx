import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AffiliateForm from "@/components/AffiliateForm";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AffiliateForm />
      <HowItWorks />
      <Footer />
    </div>
  );
}