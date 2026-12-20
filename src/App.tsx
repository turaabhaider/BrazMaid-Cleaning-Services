import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import RecurringPlans from "./components/RecurringPlans";
import WhyBrazMaid from "./components/WhyBrazMaid";
import ProcessSection from "./components/ProcessSection";
import ServiceAreas from "./components/ServiceAreas";
import ReviewsSection from "./components/ReviewsSection";
import GallerySection from "./components/GallerySection";
import EstimateSection from "./components/EstimateSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import FloatingCallButton from "./components/FloatingCallButton";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <AboutSection />
        <ServicesSection />
        <RecurringPlans />
        <WhyBrazMaid />
        <ProcessSection />
        <ServiceAreas />
        <ReviewsSection />
        <GallerySection />
        <EstimateSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingCallButton />
    </div>
  );
}