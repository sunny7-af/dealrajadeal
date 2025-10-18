import { useEffect } from "react";
import Hero from "@/components/Hero";
import OfferExplained from "@/components/OfferExplained";
import WhyChoose from "@/components/WhyChoose";
import PropertyShowcase from "@/components/PropertyShowcase";
import BookingForm from "@/components/BookingForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import OfferPopup from "@/components/OfferPopup";

const Index = () => {
  useEffect(() => {
    // Force scroll to top immediately when page loads
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    
    // Clear any hash from URL to prevent auto-scrolling to sections
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    
    // Also ensure the page starts at top on any navigation
    const handleRouteChange = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };
    
    // Listen for popstate events (back/forward navigation)
    window.addEventListener('popstate', handleRouteChange);
    
    // Additional scroll to top after a short delay to ensure it sticks
    const timeoutId = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, 100);
    
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <OfferPopup />
      <Hero />
      <OfferExplained />
      <WhyChoose />
      <PropertyShowcase />
      <BookingForm />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;
