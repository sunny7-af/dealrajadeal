import { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Gift, X, Clock, Sparkles } from "lucide-react";

const OfferPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Show popup on every page load/refresh
    setIsOpen(true);
  }, []);

  useEffect(() => {
    // Handle escape key to close popup
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when popup is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleBookNow = () => {
    setIsOpen(false);
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    // Close popup when clicking on backdrop
    if (e.target === e.currentTarget) {
      setIsOpen(false);
    }
  };

  // Handle swipe down to close on mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientY);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isSwipeDown = distance < -50; // Swipe down gesture
    
    if (isSwipeDown && popupRef.current?.scrollTop === 0) {
      setIsOpen(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent 
        ref={popupRef}
        className="max-w-[90vw] sm:max-w-md md:max-w-lg w-[90vw] sm:w-auto border-2 border-accent/20 rounded-2xl bg-gradient-to-br from-background/95 via-background/95 to-background/95 shadow-xl p-0 overflow-hidden mx-auto my-2 sm:my-8 max-h-[95vh] overflow-y-auto"
        onClick={handleBackdropClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Close button - Fixed positioning for mobile */}
        <button
          onClick={() => setIsOpen(false)}
          className="fixed sm:absolute right-3 top-3 sm:right-3 sm:top-3 z-[60] rounded-full bg-red-500/90 hover:bg-red-600 text-white border-2 border-white/20 p-2.5 shadow-xl hover:scale-110 transition-all duration-200 touch-manipulation"
          aria-label="Close offer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Mobile swipe indicator */}
        <div className="sm:hidden absolute top-1 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-white/30 rounded-full"></div>

        {/* Header Section with Background */}
        <div className="relative bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground p-3 sm:p-4 md:p-6 pb-4 sm:pb-6 md:pb-8 rounded-t-2xl">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-accent/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 text-accent font-semibold mb-2 sm:mb-3 md:mb-4 animate-pulse">
              <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
              <span className="text-xs sm:text-sm">Limited Time Offer</span>
            </div>
            <DialogHeader className="space-y-2 sm:space-y-3 md:space-y-4">
              <DialogTitle className="font-serif text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-center leading-tight pt-0.5 sm:pt-1 md:pt-2">
                <span className="text-white">Exclusive</span>{" "}
                <span className="text-accent">Royal Offer!</span>
              </DialogTitle>
              <DialogDescription className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-center text-primary-foreground/90 font-medium px-1">
                Buy 1 Plot, Get 1 Absolutely <span className="text-accent font-bold">FREE</span>
              </DialogDescription>
            </DialogHeader>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-4 sm:p-6 space-y-3 sm:space-y-4 bg-background rounded-b-2xl">
          {/* Offer Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 p-4 border-2 border-primary/20 shadow-md">
              <h4 className="font-serif text-sm sm:text-base md:text-lg font-bold text-primary mb-1 sm:mb-1.5">
                Premium Plot in XYZ
              </h4>
              <p className="text-muted-foreground text-xs">
                40x60 sq ft plot in fully developed location with all amenities
              </p>
              <div className="mt-2 sm:mt-3 flex items-center gap-1.5 sm:gap-2 text-xs text-primary">
                <span className="font-semibold">Government Approved</span>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-accent/5 to-accent/10 p-4 border-2 border-accent/30 shadow-md">
              <div className="absolute top-2 right-2 sm:top-3 sm:right-3 md:top-4 md:right-4 z-10 bg-accent text-accent-foreground px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-bold rotate-12 shadow-lg">
                FREE!
              </div>
              <h4 className="font-serif text-sm sm:text-base md:text-lg font-bold text-primary mb-1 sm:mb-1.5">
                Bonus Plot in ABC
              </h4>
              <p className="text-muted-foreground text-xs">
                30x40 sq ft plot in high-growth area with future metro access
              </p>
              <div className="mt-2 sm:mt-3 flex items-center gap-1.5 sm:gap-2 text-xs text-accent">
                <span className="font-semibold">₹XX Lakhs Value FREE</span>
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="bg-muted/50 rounded-xl p-4 space-y-2">
            <h4 className="font-semibold text-primary mb-2 flex items-center gap-2 text-xs sm:text-sm">
              What You Get:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
              {[
                "Clear Title & Spot Registration",
                "Government Approved Layouts",
                "Free Site Visits",
                "200+ Happy Landowners",
                "Flexible Payment Plans",
                "High ROI Potential"
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="text-foreground/80">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-2 pt-1 sm:pt-2">
            <Button 
              variant="gold" 
              size="default"
              className="w-full group relative overflow-hidden text-sm sm:text-base"
              onClick={handleBookNow}
            >
              <span className="relative z-10">Book Your Royal Deal Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </Button>
            <Button 
              variant="outline-gold" 
              size="default"
              className="w-full text-sm sm:text-base"
              onClick={() => setIsOpen(false)}
            >
              Explore More
            </Button>
          </div>

          {/* Fine Print */}
          <p className="text-center text-xs text-muted-foreground">
            *Terms & Conditions Apply • Limited Period Offer • Subject to Availability
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OfferPopup;
