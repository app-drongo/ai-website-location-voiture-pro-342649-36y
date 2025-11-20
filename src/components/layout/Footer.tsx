'use client';

import React from 'react';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Car, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

interface FooterData {
  company: Array<{ label: string; route: string }>;
  legal: Array<{ label: string; route: string }>;
  social: Array<{ platform: string; url: string; icon: React.ComponentType<any> }>;
}

export default function Footer() {
  const navigate = useSmartNavigation();

  const footerData: FooterData = {
    company: [
      { label: 'À propos', route: '#hero' },
      { label: 'Notre flotte', route: '#flotte' },
    ],
    legal: [
      { label: 'Conditions générales', route: '/terms' },
      { label: 'Politique de confidentialité', route: '/privacy' },
    ],
    social: [
      { platform: 'Facebook', url: 'https://facebook.com', icon: Facebook },
      { platform: 'Twitter', url: 'https://twitter.com', icon: Twitter },
      { platform: 'Instagram', url: 'https://instagram.com', icon: Instagram },
    ],
  };

  const contactInfo = [
    { icon: Phone, label: 'Téléphone', value: '+33 1 23 45 67 89' },
    { icon: Mail, label: 'Email', value: 'contact@autolux.fr' },
    { icon: MapPin, label: 'Adresse', value: '123 Avenue des Champs-Élysées, Paris' },
  ];

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <Car className="h-6 w-6" />
              </div>
              <span className="text-2xl font-bold">
                <span data-editable="brandName">AutoLux</span>
              </span>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              <span data-editable="brandDescription">
                Votre partenaire de confiance pour la location de véhicules premium. Découvrez notre
                flotte exceptionnelle et vivez une expérience de conduite unique.
              </span>
            </p>
            <div className="flex gap-3">
              {footerData.social.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <Button
                    key={index}
                    variant="outline"
                    size="icon"
                    className="hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                    onClick={() => window.open(social.url, '_blank')}
                  >
                    <IconComponent className="h-4 w-4" />
                    <span className="sr-only">{social.platform}</span>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-lg mb-6">
              <span data-editable="companyTitle">Entreprise</span>
            </h3>
            <ul className="space-y-4">
              {footerData.company.map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => navigate(item.route)}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-lg mb-6">
              <span data-editable="legalTitle">Légal</span>
            </h3>
            <ul className="space-y-4">
              {footerData.legal.map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => navigate(item.route)}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-lg mb-6">
              <span data-editable="contactTitle">Contact</span>
            </h3>
            <div className="space-y-4">
              {contactInfo.map((contact, index) => {
                const IconComponent = contact.icon;
                return (
                  <div key={index} className="flex items-start gap-3">
                    <div className="bg-muted text-muted-foreground p-2 rounded-md mt-0.5">
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{contact.label}</p>
                      <p className="text-sm text-muted-foreground">
                        <span data-editable={`contact${contact.label}`}>{contact.value}</span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <Separator className="my-12" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            <span data-editable="copyright">© 2024 AutoLux. Tous droits réservés.</span>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <button
              onClick={() => navigate('#contact')}
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              <span data-editable="contactLink">Nous contacter</span>
            </button>
            <button
              onClick={() => navigate('/support')}
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              <span data-editable="supportLink">Support</span>
            </button>
          </div>
        </div>
      </div>

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/5 to-transparent pointer-events-none" />
    </section>
  );
}
