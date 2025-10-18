import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { Phone, HelpCircle, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const FAQ = () => {
  const faqs = [
    {
      question: "Is this Buy 1 Get 1 offer really genuine?",
      answer: "Absolutely! This is a limited-time promotional offer from Deal Raja Deal to help more families own land. Both plots come with complete legal documentation, government approval, and clear titles. We've already delivered this offer to 200+ happy customers."
    },
    {
      question: "Are both layouts government approved?",
      answer: "Yes, both locations (XYZ and ABC) have complete government approvals including DTCP/RERA approvals, land use permissions, and all necessary clearances. We provide all approval documents during the booking process."
    },
    {
      question: "Can I choose which plot I get for free?",
      answer: "The main purchase is in Location XYZ (premium developed area), and the free plot is in Location ABC (high-potential developing area). This combination is designed to give you both immediate utility and future appreciation potential."
    },
    {
      question: "What is the minimum plot size available?",
      answer: "In Location XYZ, plots start from 40x60 sq ft (2400 sq ft). The free plot in Location ABC is typically 30x40 sq ft (1200 sq ft). Specific dimensions can be discussed based on availability during your site visit."
    },
    {
      question: "How long is this offer valid?",
      answer: "This is a limited-time offer with only a few plots remaining. The offer is valid until all allocated units are sold out. We recommend booking as soon as possible to secure your slot."
    },
    {
      question: "What is the payment structure?",
      answer: "We offer flexible payment plans including one-time payment with additional discounts, or easy installment options. Bank loan assistance is also available. Detailed payment terms will be shared during consultation."
    },
    {
      question: "When can I get possession?",
      answer: "Location XYZ offers immediate registration and possession as infrastructure is ready. Location ABC registration is immediate, with infrastructure development ongoing. Complete possession timelines will be provided during booking."
    },
    {
      question: "Are there any hidden charges?",
      answer: "No hidden charges! Our pricing is transparent and includes plot cost, registration charges, and basic documentation. Additional charges like stamp duty and registration fees (as per government norms) will be clearly communicated upfront."
    },
    {
      question: "Can I visit the sites before booking?",
      answer: "Absolutely! We strongly encourage free site visits. Our team will arrange transportation and give you a complete guided tour of both locations. You can inspect the plots, check amenities, and verify all details before making any commitment."
    },
    {
      question: "What amenities are provided?",
      answer: "Location XYZ includes: wide roads, street lighting, water supply, electricity, gated security, and park. Location ABC has basic infrastructure with ongoing development of similar amenities. Detailed amenity lists are available in our brochure."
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
            <span className="text-xs sm:text-sm font-medium text-accent uppercase tracking-wider">FAQ</span>
          </div>

          <div>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Got <span className="text-accent">Questions?</span>
            </h2>
            <div className="h-1 sm:h-1.5 w-16 sm:w-24 bg-accent/20 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto px-2">
            We believe in complete transparency. Here are answers to the most common questions about our{' '}
            <span className="text-accent font-semibold">exclusive 1+1 offer</span>
          </p>
        </motion.div>

        {/* FAQ Container */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="group overflow-hidden border-2 hover:border-accent/40 transition-all duration-500 hover:shadow-[0_20px_60px_-10px_hsl(var(--primary))] h-full bg-gradient-to-br from-background/95 via-background/95 to-background/95 rounded-2xl sm:rounded-3xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="p-4 sm:p-6 md:p-8 lg:p-12">
              <Accordion type="single" collapsible className="space-y-3 sm:space-y-4">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <AccordionItem 
                      value={`item-${index}`}
                      className="border-2 border-accent/20 rounded-lg sm:rounded-xl px-3 sm:px-4 md:px-6 hover:border-accent/40 transition-all duration-300 hover:shadow-lg"
                    >
                      <AccordionTrigger className="text-left text-sm sm:text-base md:text-lg font-semibold text-primary hover:text-accent py-4 sm:py-5 md:py-6 hover:no-underline group">
                        <span className="flex items-center gap-3">
                          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <HelpCircle className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
                          </div>
                          {faq.question}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed pb-4 sm:pb-5 md:pb-6 text-sm sm:text-base pl-9 sm:pl-10">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>
            </div>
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
                  Still Have Questions?
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xl mx-auto px-2">
                  Our expert team is here to help you make the best decision about your investment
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
                      Call Us Now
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
                  <a href="https://wa.me/9052197710?text=I have a question about the Buy 1 Get 1 offer" target="_blank" rel="noopener noreferrer">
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

export default FAQ;
