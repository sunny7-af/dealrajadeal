import { Shield, FileCheck, MapPinned, Users, Award, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const WhyChoose = () => {
  const features = [
    {
      icon: Shield,
      title: "Government Approved",
      description: "100% legal layouts with all necessary approvals and clearances"
    },
    {
      icon: FileCheck,
      title: "Clear Title & Registration",
      description: "Instant spot registration with clear, verified property documents"
    },
    {
      icon: MapPinned,
      title: "Free Site Visits",
      description: "Visit both locations with our team before making your decision"
    },
    {
      icon: Users,
      title: "200+ Happy Owners",
      description: "Join our growing community of satisfied landowners and investors"
    },
    {
      icon: Award,
      title: "5+ Years Excellence",
      description: "Proven track record in delivering premium real estate projects"
    },
    {
      icon: TrendingUp,
      title: "High ROI Potential",
      description: "Strategic locations with strong appreciation and growth prospects"
    }
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNTAgMjVIMzBWNWgyMHYyMHptLTIwIDB2MjBIMTBWMjVoMjB6bTIwIDIwSDMwdjIwaDIwVjQ1em0tMjAtMjB2MjBoMjBWMjVIMzB6IiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtb3BhY2l0eT0iMC4wMiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+')] opacity-5" />
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-accent/10 to-transparent" />
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-tr from-accent/10 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 animate-fade-in space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-accent/20 backdrop-blur-sm border border-accent/30">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-accent animate-pulse"></div>
            <span className="text-xs sm:text-sm font-medium text-accent uppercase tracking-wider">Why Choose Us</span>
          </div>
          
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold">
            Why Choose{' '}
            <span className="relative">
              <span className="relative z-10 bg-gradient-to-r from-accent via-accent/90 to-accent bg-clip-text text-transparent">
                Deal Raja Deal
              </span>
              <span className="absolute bottom-0 left-0 w-full h-2 sm:h-3 bg-accent/20 -skew-x-6"></span>
            </span>
          </h2>
          
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-primary-foreground/90 max-w-2xl mx-auto px-2">
            More than just land – we deliver{' '}
            <span className="text-accent font-semibold">trust</span>,{' '}
            <span className="text-accent font-semibold">transparency</span>, and{' '}
            <span className="text-accent font-semibold">tremendous value</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group animate-fade-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="relative overflow-hidden backdrop-blur-md bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 h-full transition-all duration-500 hover:shadow-[0_20px_60px_-10px_hsl(var(--accent))] hover:scale-105">
                  <div className="relative z-10">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-accent" />
                    </div>
                    
                    <h3 className="font-serif text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent">
                      {feature.title}
                    </h3>
                    
                    <p className="text-primary-foreground/80 leading-relaxed text-sm sm:text-base">
                      {feature.description}
                    </p>
                  </div>

                  {/* Hover effect gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <motion.div 
          className="mt-12 sm:mt-16 md:mt-20 text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-accent/10 via-background to-primary/10 p-6 sm:p-8 md:p-10 border border-accent/20">
            <div className="relative z-10 space-y-4 sm:space-y-6">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <div className="h-px flex-grow bg-gradient-to-r from-accent/30 to-transparent"></div>
                <h4 className="font-semibold text-sm sm:text-base md:text-lg text-white whitespace-nowrap">Our Achievements</h4>
                <div className="h-px flex-grow bg-gradient-to-l from-accent/30 to-transparent"></div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                {[
                  { number: '200+', label: 'Happy Owners' },
                  { number: '500+', label: 'Plots Sold' },
                  { number: '5+', label: 'Years Experience' },
                  { number: '100%', label: 'Legal & Approved' }
                ].map((stat, index) => (
                  <motion.div 
                    key={stat.label} 
                    className="relative group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <div className="relative overflow-hidden border-2 border-accent/20 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 bg-gradient-to-br from-background/95 via-background/95 to-background/95 hover:border-accent/40 transition-all duration-500 hover:shadow-[0_20px_60px_-10px_hsl(var(--accent))] hover:scale-105">
                      <div className="text-center relative z-10">
                        <div className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mb-1 sm:mb-2">
                          {stat.number}
                        </div>
                        <div className="text-primary/80 text-xs sm:text-sm uppercase tracking-wider font-medium">
                          {stat.label}
                        </div>
                      </div>
                      
                      {/* Decorative elements */}
                      <div className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-accent/40"></div>
                      <div className="absolute -bottom-0.5 -left-0.5 sm:-bottom-1 sm:-left-1 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-accent/40"></div>
                      
                      {/* Hover effect gradient */}
                      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Decorative background */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNTAgMjVIMzBWNWgyMHYyMHptLTIwIDB2MjBIMTBWMjVoMjB6bTIwIDIwSDMwdjIwaDIwVjQ1em0tMjAtMjB2MjBoMjBWMjVIMzB6IiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtb3BhY2l0eT0iMC4wMiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+')] opacity-5" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChoose;
