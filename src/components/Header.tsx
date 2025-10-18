// Header.tsx
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  scrollToOfferExplained: () => void;
}

const navOptions = [
  { label: 'Deals', action: 'scroll' }, // Indicate this is a scroll action
  { label: 'About Us', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
];

export default function Header({ scrollToOfferExplained }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className="w-full sticky top-0 z-50 transition-all duration-300 bg-white/30 backdrop-blur-xl border-b border-white/10"
      style={{
        WebkitBackdropFilter: 'blur(12px)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        <a href="/" className="flex items-center select-none group">
          <span
            className="font-serif font-bold text-xl sm:text-2xl md:text-4xl text-primary tracking-tight transition-all duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:drop-shadow-[0_0_10px_rgba(var(--primary),0.3)]"
          >
            DealRajaDeal
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex space-x-6 lg:space-x-8 text-base lg:text-lg font-medium">
            {navOptions.map((option) => (
              <li key={option.label} className="relative">
                <a
                  href={option.href || '#'}
                  onClick={(e) => {
                    if (option.action === 'scroll') {
                      e.preventDefault();
                      scrollToOfferExplained();
                    }
                  }}
                  className="text-gray-700 hover:text-primary transition-colors duration-200 group"
                >
                  {option.label}
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full opacity-70" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden p-2 hover:bg-white/20"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6 text-primary" />
          ) : (
            <Menu className="h-6 w-6 text-primary" />
          )}
        </Button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-white/20 backdrop-blur-xl">
          <nav className="px-4 py-4">
            <ul className="space-y-3">
              {navOptions.map((option) => (
                <li key={option.label}>
                  <a
                    href={option.href || '#'}
                    onClick={(e) => {
                      if (option.action === 'scroll') {
                        e.preventDefault();
                        scrollToOfferExplained();
                        closeMobileMenu();
                      } else {
                        closeMobileMenu();
                      }
                    }}
                    className="block px-4 py-3 text-lg font-medium text-gray-700 hover:text-primary hover:bg-white/10 rounded-lg transition-colors duration-200"
                  >
                    {option.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}