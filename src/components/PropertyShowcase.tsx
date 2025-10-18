import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Download, ExternalLink } from "lucide-react";
import plot1 from "@/assets/plot-location-1.jpg";
import plot2 from "@/assets/plot-location-2.jpg";
import { useDraggableScroll } from "@/hooks/useDraggableScroll";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import "@/styles/scrollbar.css";

const PropertyShowcase = () => {
  const { containerRef, progress, isDragging } = useDraggableScroll();

  const properties = [
    {
      id: 1,
      name: "Premium Location XYZ",
      type: "Main Purchase",
      image: plot1,
      highlights: [
        "40x60 plots available",
        "Gated community",
        "20 min from city center",
        "Near major IT hubs",
        "Shopping & schools nearby"
      ],
      amenities: ["Water Supply", "Street Lights", "Wide Roads", "Park", "Security"]
    },
    {
      id: 2,
      name: "Bonus Location ABC",
      type: "Free with Purchase",
      image: plot2,
      highlights: [
        "30x40 plots (FREE)",
        "Developing area",
        "High appreciation zone",
        "Upcoming metro station",
        "Future growth corridor"
      ],
      amenities: ["Basic Infrastructure", "Road Access", "Electricity", "Development Plans", "Clear Title"]
    }
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-background relative overflow-x-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4 sm:space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-accent/10 border border-accent/20">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-xs sm:text-sm font-medium text-accent uppercase tracking-wider">Exclusive Properties</span>
          </div>

          <div>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Your Royal Properties
            </h2>
            <div className="h-1 sm:h-1.5 w-16 sm:w-24 bg-accent/20 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto px-2">
            Experience luxury living with our exclusive{' '}
            <span className="text-accent font-semibold">1+1 offer</span> featuring two
            prime locations designed for your success
          </p>
        </motion.div>

        {/* Scroll Progress Bar */}
        <motion.div 
          className="w-full h-1 bg-muted rounded-full mb-8 max-w-7xl mx-auto overflow-hidden"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="h-full bg-accent rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </motion.div>

        {/* Property Cards Container */}
        <div
          ref={containerRef}
          className={cn(
            "flex gap-4 sm:gap-6 md:gap-8 overflow-x-auto pb-6 sm:pb-8 -mx-2 sm:-mx-4 px-2 sm:px-4 md:px-8",
            "cursor-grab select-none hide-scrollbar",
            isDragging && "cursor-grabbing"
          )}
          style={{
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              className="min-w-[280px] sm:min-w-[320px] md:min-w-[400px] flex-shrink-0 scroll-snap-align-start"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="group overflow-hidden border-2 hover:border-accent/40 transition-all duration-500 hover:shadow-[0_20px_60px_-10px_hsl(var(--primary))] h-full bg-gradient-to-br from-background/95 via-background/95 to-background/95">
                <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
                  <motion.img 
                    src={property.image} 
                    alt={property.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.7 }}
                  />
                  {/* Multiple gradients for better text visibility */}
                  <div className="absolute inset-0">
                    {/* Bottom to top dark gradient for text */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    {/* Additional side gradient for depth */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
                  </div>
                  
                  {/* Badge */}
                  <div className="absolute top-3 right-3 sm:top-4 sm:right-4 md:top-6 md:right-6">
                    <motion.div 
                      className={`px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full font-semibold text-xs sm:text-sm shadow-xl backdrop-blur-sm ${
                        property.type === "Main Purchase" 
                          ? "bg-white/95 text-primary border-2 border-primary/30" 
                          : "bg-white/95 text-accent border-2 border-accent/30"
                      }`}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      {property.type === "Main Purchase" ? "Premium Plot" : "Complimentary Plot"}
                    </motion.div>
                  </div>

                  {/* Location Name */}
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 md:bottom-6 md:left-6 md:right-6 z-10">
                    <div className="inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full bg-gradient-to-r from-primary/95 to-accent/95 shadow-xl backdrop-blur-sm mb-2 sm:mb-3 md:mb-4 border border-white/20">
                      <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                      <span className="text-xs sm:text-sm font-semibold text-white">Premium Location</span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">
                        <span className="bg-gradient-to-r from-white via-white to-accent bg-clip-text text-transparent drop-shadow-lg">
                          {property.name}
                        </span>
                      </h3>
                      <div className="w-16 sm:w-20 md:w-24 h-0.5 sm:h-1 rounded-full bg-gradient-to-r from-accent via-white to-accent/50"></div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6 md:p-8">
                  {/* Highlights */}
                  <div className="mb-6 sm:mb-8">
                    <div className="flex items-center gap-2 mb-3 sm:mb-4">
                      <div className="h-px flex-grow bg-gradient-to-r from-accent/30 to-transparent"></div>
                      <h4 className="font-semibold text-sm sm:text-base md:text-lg text-primary whitespace-nowrap">Key Highlights</h4>
                      <div className="h-px flex-grow bg-gradient-to-l from-accent/30 to-transparent"></div>
                    </div>
                    <ul className="space-y-2 sm:space-y-3">
                      {property.highlights.map((highlight, idx) => (
                        <motion.li 
                          key={highlight} 
                          className="flex items-start gap-2 sm:gap-3 group"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.1 }}
                        >
                          <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-accent"></div>
                          </div>
                          <span className="text-foreground/80 leading-relaxed text-xs sm:text-sm">{highlight}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Amenities */}
                  <div className="mb-6 sm:mb-8">
                    <div className="flex items-center gap-2 mb-3 sm:mb-4">
                      <div className="h-px flex-grow bg-gradient-to-r from-accent/30 to-transparent"></div>
                      <h4 className="font-semibold text-sm sm:text-base md:text-lg text-primary whitespace-nowrap">Premium Amenities</h4>
                      <div className="h-px flex-grow bg-gradient-to-l from-accent/30 to-transparent"></div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {property.amenities.map((amenity, idx) => (
                        <motion.span 
                          key={amenity}
                          className="px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 text-foreground/90 rounded-full text-xs sm:text-sm hover:scale-105 transition-transform cursor-default"
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.1 }}
                        >
                          {amenity}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-col gap-2 sm:gap-3">
                    <Button 
                      variant="royal" 
                      className="w-full group text-sm sm:text-base"
                      onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                      <span className="relative inline-flex items-center gap-2">
                        Book Site Visit
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                      </span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full group/btn hover:bg-accent/5 border-accent/20 text-sm sm:text-base"
                    >
                      <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-accent group-hover/btn:animate-bounce" />
                      Download Details
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom Info */}
        <motion.div 
          className="mt-12 sm:mt-16 md:mt-20 text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-accent/10 via-background to-primary/10 p-6 sm:p-8 md:p-10 border border-accent/20">
            <div className="relative z-10 space-y-4 sm:space-y-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto rounded-xl sm:rounded-2xl bg-accent/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-accent" />
              </div>
              
              <div>
                <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-2 sm:mb-3">
                  Experience Your Future Home
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xl mx-auto px-2">
                  Schedule a personalized site visit with our expert team and discover both premium locations in person
                </p>
              </div>
              
              <Button 
                variant="gold" 
                size="lg"
                className="group w-full sm:w-auto text-sm sm:text-base"
                onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span className="relative inline-flex items-center gap-2">
                  Schedule Free Site Visit
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </Button>
            </div>

            {/* Decorative background */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNTAgMjVIMzBWNWgyMHYyMHptLTIwIDB2MjBIMTBWMjVoMjB6bTIwIDIwSDMwdjIwaDIwVjQ1em0tMjAtMjB2MjBoMjBWMjVIMzB6IiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtb3BhY2l0eT0iMC4wMiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+')] opacity-5" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PropertyShowcase;