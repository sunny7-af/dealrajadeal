import { MapPin, Phone, Mail, Facebook, Instagram, Youtube, Crown, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNTAgMjVIMzBWNWgyMHYyMHptLTIwIDB2MjBIMTBWMjVoMjB6bTIwIDIwSDMwdjIwaDIwVjQ1em0tMjAtMjB2MjBoMjBWMjVIMzB6IiBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtb3BhY2l0eT0iMC4wMiIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+')] opacity-5" />
      
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16 sm:py-20 md:py-24 relative z-10">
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
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-white via-accent to-white bg-clip-text text-transparent">
              Get In <span className="text-accent">Touch</span>
            </h2>
            <div className="h-1 sm:h-1.5 w-16 sm:w-24 bg-accent/20 mx-auto mt-3 sm:mt-4 rounded-full"></div>
          </div>

          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-primary-foreground/80 max-w-2xl mx-auto px-2">
            Ready to secure your{' '}
            <span className="text-accent font-semibold">exclusive 1+1 offer</span>? 
            Contact us today for a personalized consultation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div 
              className="mb-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  Deal Raja Deal
                </h3>
                <p className="text-accent text-sm sm:text-base font-medium">Royal Deals. Real Plots.</p>
              </div>
            </motion.div>
            <motion.p 
              className="text-primary-foreground/70 leading-relaxed mb-6 max-w-md text-sm sm:text-base"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Making land ownership royal and rewarding. We're committed to delivering transparent, legal, and value-driven real estate opportunities to help you build your future.
            </motion.p>
            <motion.div 
              className="flex gap-3 sm:gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {[
                { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
                { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
                { href: "https://youtube.com", icon: Youtube, label: "YouTube" },
                { href: "https://wa.me/1234567890", icon: MessageCircle, label: "WhatsApp", isWhatsApp: true }
              ].map((social, index) => (
                <motion.a 
                  key={social.label}
                  href={social.href} 
                target="_blank"
                rel="noopener noreferrer"
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ${
                    social.isWhatsApp 
                      ? "bg-[#25D366] hover:bg-[#20BA5A]" 
                      : "bg-white/10 hover:bg-accent hover:text-accent-foreground"
                  }`}
                  aria-label={social.label}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <div className="h-px flex-grow bg-gradient-to-r from-accent/30 to-transparent"></div>
              <h4 className="font-semibold text-sm sm:text-base md:text-lg text-white whitespace-nowrap">Quick Links</h4>
              <div className="h-px flex-grow bg-gradient-to-l from-accent/30 to-transparent"></div>
            </div>
            <ul className="space-y-2 sm:space-y-3">
              {['Home', 'About Us', 'Properties', 'Testimonials', 'Contact'].map((link, index) => (
                <motion.li 
                  key={link}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <a 
                    href={`#${link.toLowerCase().replace(' ', '-')}`}
                    className="text-primary-foreground/70 hover:text-accent transition-colors duration-300 inline-block text-sm sm:text-base hover:translate-x-1 transform"
                  >
                    {link}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <div className="h-px flex-grow bg-gradient-to-r from-accent/30 to-transparent"></div>
              <h4 className="font-semibold text-sm sm:text-base md:text-lg text-white whitespace-nowrap">Contact Info</h4>
              <div className="h-px flex-grow bg-gradient-to-l from-accent/30 to-transparent"></div>
            </div>
            <ul className="space-y-3 sm:space-y-4">
              <motion.li 
                className="flex items-start gap-3 group"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform">
                  <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
                </div>
                <span className="text-primary-foreground/70 text-sm sm:text-base">
                  Divya Diamonds, Kavuri Hills<br />
                  Madhapur, Hyderabad, 500001
                </span>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
              >
                <a 
                  href="tel:+91 9052197710"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-accent transition-colors duration-300 group"
                >
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
                  </div>
                  <span className="text-sm sm:text-base">+91 9052197710</span>
                </a>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
              >
                <a 
                  href="mailto:info@dealrajadeal.com"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-accent transition-colors duration-300 group"
                >
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-accent" />
                  </div>
                  <span className="text-sm sm:text-base">info@dealrajadeal.com</span>
                </a>
              </motion.li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 relative z-10">
        <div className="container mx-auto px-4 py-6 sm:py-8">
          <motion.div 
            className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm sm:text-base text-primary-foreground/60"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              © {currentYear} Deal Raja Deal. All rights reserved.
            </motion.p>
            <motion.div 
              className="flex flex-wrap gap-4 sm:gap-6 justify-center md:justify-end"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {[
                { href: "#privacy", text: "Privacy Policy" },
                { href: "#terms", text: "Terms of Service" },
                { href: "#legal", text: "Legal" }
              ].map((link, index) => (
                <motion.a 
                  key={link.text}
                  href={link.href} 
                  className="hover:text-accent transition-colors duration-300 hover:translate-y-[-2px] transform"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  {link.text}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
