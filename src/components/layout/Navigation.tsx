'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Menu, X, Car } from 'lucide-react';

export default function Navigation() {
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const navigationItems = [
    { label: 'Home', href: '/' },
    { label: 'Flotte', href: '/' },
    { label: 'Contact', href: '/' },
  ];

  const handleNavClick = (href: string, label: string) => {
    if (label === 'Home') {
      navigate(href);
    } else {
      // For single-page navigation, scroll to section
      const element = document.getElementById(label.toLowerCase());
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  return (
    <section
      id="navigation"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <nav
        className={`
        transition-all duration-300 border-b
        ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md border-border shadow-sm'
            : 'bg-transparent border-transparent'
        }
      `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <Car className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span
                  data-editable="brand-name"
                  className="text-lg font-bold text-foreground leading-tight"
                >
                  AutoLux
                </span>
                <span
                  data-editable="brand-tagline"
                  className="text-xs text-muted-foreground leading-tight"
                >
                  Premium Car Rental
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  onClick={() => handleNavClick(item.href, item.label)}
                  className="
                    relative px-4 py-2 text-sm font-medium
                    text-foreground hover:text-primary
                    hover:bg-accent/50 rounded-lg
                    transition-all duration-200
                    group
                  "
                >
                  <span data-editable={`nav-${item.label.toLowerCase()}`}>{item.label}</span>
                  <div
                    className="
                    absolute bottom-0 left-1/2 transform -translate-x-1/2
                    w-0 h-0.5 bg-primary rounded-full
                    group-hover:w-6 transition-all duration-200
                  "
                  />
                </Button>
              ))}
            </div>

            {/* CTA Button - Desktop */}
            <div className="hidden md:flex items-center space-x-4">
              <Button
                onClick={() => navigate('/')}
                className="
                  bg-primary text-primary-foreground
                  hover:bg-primary/90 px-6 py-2
                  rounded-lg font-medium
                  transition-all duration-200
                  shadow-sm hover:shadow-md
                "
              >
                <span data-editable="cta-button">Réserver Maintenant</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-foreground hover:bg-accent/50"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={`
          md:hidden transition-all duration-300 ease-in-out overflow-hidden
          ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
        `}
        >
          <div className="bg-background/95 backdrop-blur-md border-t border-border">
            <div className="px-4 py-4 space-y-2">
              {navigationItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  onClick={() => handleNavClick(item.href, item.label)}
                  className="
                    w-full justify-start px-4 py-3
                    text-foreground hover:text-primary
                    hover:bg-accent/50 rounded-lg
                    transition-all duration-200
                  "
                >
                  <span data-editable={`mobile-nav-${item.label.toLowerCase()}`}>{item.label}</span>
                </Button>
              ))}

              {/* Mobile CTA */}
              <div className="pt-4 border-t border-border">
                <Button
                  onClick={() => navigate('/')}
                  className="
                    w-full bg-primary text-primary-foreground
                    hover:bg-primary/90 py-3 rounded-lg
                    font-medium transition-all duration-200
                  "
                >
                  <span data-editable="mobile-cta-button">Réserver Maintenant</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
