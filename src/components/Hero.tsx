import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, Timer, MessageCircle } from "lucide-react";
import BackgroundSlider from "@/components/ui/background-slider";
import ParticleBackground from './ParticleBackground';
import './timer-animations.css';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 7,
    hours: 12,
    minutes: 30,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    // Trigger entrance animations
    const animationTimeout = setTimeout(() => setIsVisible(true), 100);

    return () => {
      clearInterval(timer);
      clearTimeout(animationTimeout);
    };
  }, []);

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Particle Background */}
      <ParticleBackground />

      {/* Dynamic Background Slider */}
      <BackgroundSlider />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-4 sm:py-6 text-center flex-1 flex items-center">
        <div className="max-w-5xl mx-auto w-full">
          {/* Card Container */}
          <div 
            className="backdrop-blur-sm bg-white/5 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 border border-white/10 shadow-2xl transform transition-all duration-1000"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
            }}
          >
            {/* Badge */}
            <div 
              className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 text-accent font-semibold text-xs sm:text-sm transform transition-all duration-700 hover:scale-105"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: '200ms'
              }}
            >
              <Timer className="w-3 h-3 sm:w-4 sm:h-4 animate-pulse" />
              <span>Limited Time Royal Offer</span>
            </div>

            {/* Main Headline */}
            <h1 
              className="font-serif text-3xl sm:text-4xl md:text-6xl lg:text-8xl xl:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-accent/90 mt-4 sm:mt-6 leading-tight"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: '400ms'
              }}
            >
              Buy 1 Plot, Get 1 <span className="text-accent animate-text-gradient">FREE</span>
            </h1>

            {/* Subheadline */}
            <p 
              className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-white/90 font-light max-w-3xl mx-auto leading-relaxed mt-4 sm:mt-6 px-2"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: '600ms'
              }}
            >
              Own your dream land in{' '}
              <span className="font-semibold bg-gradient-to-r from-accent to-white bg-clip-text text-transparent">
                Premium Location XYZ
              </span>{' '}
              and get another plot absolutely{' '}
              <span className="font-semibold bg-gradient-to-r from-white to-accent bg-clip-text text-transparent">
                FREE
              </span>{' '}
              in Location ABC
            </p>

            {/* CTAs */}
            <div 
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mt-6 sm:mt-8 px-2"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: '800ms'
              }}
            >
              <Button 
                variant="gold" 
                size="lg"
                className="w-full sm:w-auto group relative overflow-hidden transform hover:scale-105 hover:shadow-lg transition-all duration-300 bg-gradient-to-r from-accent via-accent to-accent bg-size-200 bg-pos-0 hover:bg-pos-100 text-sm sm:text-base"
                onClick={scrollToBooking}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Book Your Deal Now
                  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              </Button>
              <Button 
                variant="outline-gold" 
                size="lg"
                className="w-full sm:w-auto group hover:scale-105 transition-transform duration-300 text-sm sm:text-base"
                onClick={scrollToBooking}
              >
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-[15deg] transition-transform duration-300" />
                <span className="ml-2">Schedule Site Visit</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Countdown Timer - Mobile Optimized */}
      <div className="fixed bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-auto sm:w-auto z-50 bg-black/20 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group animate-slide-in-left" style={{ transform: 'scale(0.50)', transformOrigin: 'center' }}>
        <div className="space-y-2">
          <div className="flex items-center justify-center sm:justify-start gap-2 group-hover:translate-x-1 transition-transform">
            <Timer className="w-3 h-3 sm:w-4 sm:h-4 text-accent animate-pulse" />
            <h4 className="text-xs sm:text-sm font-medium text-white/90 text-center sm:text-left">
              <span className="text -accent animate-text-gradient bg-gradient-to-r from-accent via-white to-accent bg-300% bg-clip-text text-transparent">
                Offer Available Upto
              </span>
            </h4>
          </div>
          <div className="flex justify-center sm:justify-start gap-2 sm:gap-3 sm:pl-6">
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hrs', value: timeLeft.hours },
              { label: 'Min', value: timeLeft.minutes },
              { label: 'Sec', value: timeLeft.seconds }
            ].map((item, index) => (
              <div 
                key={item.label} 
                className="relative group/item"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  animation: 'bounce-in 0.5s ease-out forwards'
                }}
              >
                <div className="relative overflow-hidden border-2 border-accent/20 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 bg-gradient-to-br from-background/95 via-background/95 to-background/95 hover:border-accent/40 transition-all duration-500 hover:shadow-[0_20px_60px_-10px_hsl(var(--accent))] hover:scale-105">
                  <div className="text-center relative z-10">
                    <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-accent font-mono group-hover/item:text-primary transition-colors mb-1 sm:mb-2">
                      {item.value.toString().padStart(2, '0')}
                    </div>
                    <div className="text-[8px] sm:text-[10px] md:text-xs text-primary/80 font-medium uppercase tracking-wider">
                      {item.label}
                    </div>
                  </div>
                  
                  {/* Decorative elements */}
                  <div className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-accent/40"></div>
                  <div className="absolute -bottom-0.5 -left-0.5 sm:-bottom-1 sm:-left-1 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-accent/40"></div>
                  
                  {/* Hover effect gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator - Hidden on mobile */}
      <div className="hidden sm:block absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </div>

      {/* Floating WhatsApp Button - Mobile Optimized */}
      <a
        href="https://wa.me/9052197710?text=I'm interested in the Buy 1 Get 1 Plot offer"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 bg-[#25D366] text-white p-3 sm:p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 group"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
        <span className="hidden sm:block absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#25D366] text-white px-4 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
          Chat with us
        </span>
      </a>
    </section>
  );
};

export default Hero;
