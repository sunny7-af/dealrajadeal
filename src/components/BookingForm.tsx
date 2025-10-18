import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Phone, User, IndianRupee, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { FloatingLabelInput } from "@/components/ui/floating-label-input";

interface FormErrors {
  name?: string;
  phone?: string;
  budget?: string;
}

const BookingForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    budget: ""
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    if (!formData.name) {
      newErrors.name = "Name is required";
      isValid = false;
    }
    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[- ]/g, ''))) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    // Format the WhatsApp message
    const message = `Hi! I'm interested in the Buy 1 Get 1 Plot offer.%0A%0AName: ${formData.name}%0APhone: ${formData.phone}${formData.budget ? `%0ABudget: ${formData.budget}` : ''}`;
    
    // Open WhatsApp with the message
    window.open(`https://wa.me/9052197710?text=${message}`, '_blank');

    // Show success toast
    toast({
      title: "Success!",
      description: "Redirecting you to WhatsApp...",
    });

    // Reset form
    setFormData({
      name: "",
      phone: "",
      budget: ""
    });
  };

  return (
    <section id="booking" className="py-16 sm:py-20 md:py-24 bg-background relative overflow-x-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4 sm:space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-accent/10 border border-accent/20">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-xs sm:text-sm font-medium text-accent uppercase tracking-wider">Contact Us</span>
          </div>

          <div>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Book Your <span className="text-accent">Royal Deal</span>
            </h2>
            <div className="h-1 sm:h-1.5 w-16 sm:w-24 bg-accent/20 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto px-2">
            Fill in your details and connect with us on WhatsApp for your{' '}
            <span className="text-accent font-semibold">exclusive 1+1 offer</span>
          </p>
        </motion.div>

        {/* Form Card Container */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="group overflow-hidden border-2 hover:border-accent/40 transition-all duration-500 hover:shadow-[0_20px_60px_-10px_hsl(var(--primary))] h-full bg-gradient-to-br from-background/95 via-background/95 to-background/95 rounded-2xl sm:rounded-3xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-0 shadow-none bg-transparent">
              <div className="p-4 sm:p-6 md:p-8 lg:p-12">
                <form onSubmit={handleSubmit} className="relative overflow-hidden">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Form Fields */}
                    <div className="mb-6 sm:mb-8">
                      <div className="flex items-center gap-2 mb-3 sm:mb-4">
                        <div className="h-px flex-grow bg-gradient-to-r from-accent/30 to-transparent"></div>
                        <h4 className="font-semibold text-sm sm:text-base md:text-lg text-primary whitespace-nowrap">Your Details</h4>
                        <div className="h-px flex-grow bg-gradient-to-l from-accent/30 to-transparent"></div>
                      </div>
                      <div className="grid gap-4 sm:gap-6">
                        <FloatingLabelInput
                          label="Full Name *"
                          icon={<User className="w-4 h-4 sm:w-5 sm:h-5" />}
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          error={errors.name}
                          autoFocus
                        />
                        <FloatingLabelInput
                          label="Phone Number *"
                          icon={<Phone className="w-4 h-4 sm:w-5 sm:h-5" />}
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          error={errors.phone}
                        />
                        <FloatingLabelInput
                          label="Budget Range (Optional)"
                          icon={<IndianRupee className="w-4 h-4 sm:w-5 sm:h-5" />}
                          value={formData.budget}
                          onChange={(e) => setFormData({...formData, budget: e.target.value})}
                          error={errors.budget}
                        />
                      </div>
                    </div>

                    {/* Trust Badges */}
                    <div className="mb-6 sm:mb-8">
                      <div className="flex items-center gap-2 mb-3 sm:mb-4">
                        <div className="h-px flex-grow bg-gradient-to-r from-accent/30 to-transparent"></div>
                        <h4 className="font-semibold text-sm sm:text-base md:text-lg text-primary whitespace-nowrap">Why Choose Us</h4>
                        <div className="h-px flex-grow bg-gradient-to-l from-accent/30 to-transparent"></div>
                      </div>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {[
                          "Instant WhatsApp Connection",
                          "No Spam Guarantee", 
                          "Your Privacy Protected",
                          "200+ Happy Customers",
                          "Government Approved",
                          "Free Site Visits"
                        ].map((feature, idx) => (
                          <motion.span 
                            key={feature}
                            className="px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 text-foreground/90 rounded-full text-xs sm:text-sm hover:scale-105 transition-transform cursor-default"
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: idx * 0.1 }}
                          >
                            {feature}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Submit Button */}
                    <div className="flex flex-col gap-2 sm:gap-3">
                      <Button
                        type="submit"
                        variant="royal"
                        className="w-full group text-sm sm:text-base"
                      >
                        <span className="relative inline-flex items-center gap-2">
                          Continue on WhatsApp
                          <span className="group-hover:translate-x-1 transition-transform">→</span>
                          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                        </span>
                      </Button>
                    </div>
                  </motion.div>
                </form>
              </div>
            </Card>
          </motion.div>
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
                <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-accent" />
              </div>
              
              <div>
                <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-2 sm:mb-3">
                  Prefer to Talk Directly?
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xl mx-auto px-2">
                  Our expert team is ready to answer your questions and guide you through the booking process
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Button 
                  variant="gold" 
                  size="lg"
                  className="group text-sm sm:text-base"
                  asChild
                >
                  <a href="tel:+91 9052197710">
                    <span className="relative inline-flex items-center gap-2">
                      Call: +91 9052197710
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </span>
                  </a>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="group text-sm sm:text-base border-accent/20 hover:bg-accent/5"
                  asChild
                >
                  <a href="https://wa.me/9052197710" target="_blank" rel="noopener noreferrer">
                    <span className="relative inline-flex items-center gap-2">
                      WhatsApp Us
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </span>
                  </a>
                </Button>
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

export default BookingForm;
