import { MapPin, Gift, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";

const OfferExplained = () => {
  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 animate-fade-in space-y-4 sm:space-y-6">
          <div className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 bg-accent/10 rounded-full">
            <span className="text-accent font-semibold text-xs sm:text-sm tracking-wide">EXCLUSIVE OPPORTUNITY</span>
          </div>
          
          <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Transform Your Investment
            <span className="block mt-1 sm:mt-2 text-accent">With The Royal Deal</span>
          </h2>
          
          <p className="text-sm sm:text-base md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed px-2">
            Secure two premium plots at an exceptional value, creating a legacy of prosperity for generations.
          </p>
          
          <div className="flex items-center justify-center gap-6 sm:gap-8 pt-2 sm:pt-4">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">2X</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Land Assets</div>
            </div>
            <div className="h-8 sm:h-12 w-px bg-primary/20"></div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-accent mb-1">1X</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Investment</div>
            </div>
          </div>
        </div>

        {/* Main Offer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto mb-8">
          {/* Buy Plot */}
          <Card className="group relative overflow-hidden border-2 border-primary/20 hover:border-primary/40 transition-all duration-500 hover:shadow-[0_20px_60px_-10px_hsl(var(--primary))] animate-fade-in">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
            <div className="relative p-4 sm:p-6 md:p-8 lg:p-10">
              {/* Premium Badge */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 animate-fade-in">
                <div className="flex items-center gap-1 sm:gap-2 bg-gradient-to-r from-primary/10 to-accent/10 backdrop-blur-sm px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full border border-primary/20 shadow-lg">
                  <span className="text-xs sm:text-sm font-medium text-primary">Premium Plot</span>
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary animate-pulse"></div>
                </div>
              </div>

              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                <MapPin className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
              </div>
              
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-semibold mb-3 sm:mb-4">
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-primary/20 flex items-center justify-center text-xs">1</span>
                Step One: Invest
              </div>

              <h3 className="font-serif text-xl sm:text-2xl md:text-4xl font-bold text-primary mb-3 sm:mb-4">
                Premium Plot in<br />
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Location XYZ</span>
              </h3>
              
              <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base md:text-lg leading-relaxed">
                Strategic location with world-class infrastructure and modern amenities
              </p>

              <div className="bg-primary/5 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6">
                <h4 className="font-semibold text-primary mb-3 sm:mb-4 text-sm sm:text-base">Premium Features</h4>
                <ul className="space-y-2 sm:space-y-3">
                  {[
                    'RERA Approved Layout',
                    'Clear Title & Spot Registration',
                    'Wide Roads & Smart Infrastructure',
                    'Water, Electricity & Modern Utilities'
                  ].map((feature) => (
                    <li key={feature} className="flex items-start gap-2 sm:gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/80 text-xs sm:text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                <div className="text-xs sm:text-sm font-medium text-primary/80 mb-2">Investment Starting From</div>
                <div className="flex items-baseline gap-2">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">₹45 Lakhs*</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">(All inclusive)</div>
                </div>
              </div>
            </div>
          </Card>

          {/* Get Free Plot */}
          <Card className="group relative overflow-hidden border-2 border-accent/30 hover:border-accent/50 transition-all duration-500 hover:shadow-[0_20px_60px_-10px_hsl(var(--accent))] animate-fade-in" style={{animationDelay: '0.2s'}}>
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
            
            {/* FREE Badge */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 animate-fade-in">
              <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-accent/10 to-primary/10 backdrop-blur-sm px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full border border-accent/20 shadow-lg hover:scale-105 transition-transform duration-300">
                <span className="text-xs sm:text-sm font-medium text-accent">Complimentary Plot</span>
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-accent animate-pulse"></div>
              </div>
            </div>

            <div className="relative p-4 sm:p-6 md:p-8 lg:p-10">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-accent/20 to-primary/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                <Gift className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-accent" />
              </div>
              
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-accent/10 text-accent text-xs sm:text-sm font-semibold mb-3 sm:mb-4">
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-accent/20 flex items-center justify-center text-xs">2</span>
                Step Two: Get Free Plot
              </div>

              <h3 className="font-serif text-xl sm:text-2xl md:text-4xl font-bold text-primary mb-3 sm:mb-4">
                Bonus Plot in<br />
                <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">Location ABC</span>
              </h3>
              
              <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base md:text-lg leading-relaxed">
                High-potential plot in a rapidly developing premium location
              </p>

              <div className="bg-accent/5 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6">
                <h4 className="font-semibold text-accent mb-3 sm:mb-4 text-sm sm:text-base">Additional Benefits</h4>
                <ul className="space-y-2 sm:space-y-3">
                  {[
                    'Government Approved Layout',
                    'Complete Legal Documentation',
                    'Upcoming Smart Infrastructure',
                    'High Return on Investment'
                  ].map((feature) => (
                    <li key={feature} className="flex items-start gap-2 sm:gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/80 text-xs sm:text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                <div className="text-xs sm:text-sm font-medium text-accent/80 mb-2">Added Value Worth</div>
                <div className="flex items-baseline gap-2">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">₹35 Lakhs</div>
                  <div className="text-sm sm:text-lg font-bold text-accent">FREE!</div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Bottom CTA removed as requested */}
      </div>
    </section>
  );
};

export default OfferExplained;
