'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { ChevronDown, MapPin, Calendar, Users, Star, Play, ArrowRight } from 'lucide-react';

export default function Hero() {
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToFlotte = () => {
    const flotteSection = document.getElementById('flotte');
    if (flotteSection) {
      flotteSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const features = [
    { icon: MapPin, text: 'Livraison gratuite', subtext: 'Dans toute la ville' },
    { icon: Calendar, text: 'Réservation flexible', subtext: 'Annulation gratuite' },
    { icon: Users, text: 'Service 24/7', subtext: 'Support client dédié' },
  ];

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-background">
      <div className="grid lg:grid-cols-2 min-h-screen">
        {/* Left Side - Content */}
        <div className="flex items-center justify-center px-6 py-12 lg:px-12 xl:px-16">
          <div className="w-full max-w-xl">
            {/* Badge */}
            <div
              className={`transform transition-all duration-1000 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-8">
                <Star className="w-4 h-4 fill-current" />
                <span data-editable="badge-text">Agence de location premium</span>
              </div>
            </div>

            {/* Main Heading */}
            <div
              className={`transform transition-all duration-1000 delay-200 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold text-foreground mb-6 leading-tight">
                <span data-editable="hero-title-1" className="block mb-2">
                  Votre voyage
                </span>
                <span data-editable="hero-title-2" className="block mb-2">
                  commence avec
                </span>
                <span
                  data-editable="hero-title-3"
                  className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent"
                >
                  AutoLux
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <div
              className={`transform transition-all duration-1000 delay-400 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                <span data-editable="hero-subtitle">
                  Découvrez notre flotte premium de véhicules de luxe. Location simple, service
                  exceptionnel, expérience inoubliable pour tous vos déplacements.
                </span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div
              className={`transform transition-all duration-1000 delay-600 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
                  onClick={() => navigate('/reservation')}
                >
                  <span data-editable="cta-primary">Réserver maintenant</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 group"
                  onClick={scrollToFlotte}
                >
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                  <span data-editable="cta-secondary">Voir la flotte</span>
                </Button>
              </div>
            </div>

            {/* Trust Indicators */}
            <div
              className={`transform transition-all duration-1000 delay-800 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-sm font-medium">
                    <span data-editable="rating">4.9/5 sur 2,847 avis</span>
                  </span>
                </div>
                <div className="text-sm font-medium">
                  <span data-editable="vehicles-count">Plus de 200 véhicules</span>
                </div>
              </div>
            </div>

            {/* Features */}
            <div
              className={`transform transition-all duration-1000 delay-1000 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              <div className="grid grid-cols-1 gap-4">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-lg bg-card/50 hover:bg-card transition-all duration-300 border border-border/50"
                  >
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <feature.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-card-foreground text-sm">
                        <span data-editable={`feature-${index}-title`}>{feature.text}</span>
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        <span data-editable={`feature-${index}-subtitle`}>{feature.subtext}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="relative lg:block hidden">
          {/* Main Hero Image */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&h=1200&fit=crop&auto=format"
              alt="Luxury car rental fleet"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/10 to-background/30" />
          </div>

          {/* Floating Cards */}
          <div className="absolute inset-0 flex items-center justify-center p-8">
            {/* Experience Card */}
            <Card
              className={`absolute top-20 right-8 bg-card/90 backdrop-blur-sm border-border/50 p-6 shadow-xl transform transition-all duration-1000 delay-1200 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">
                  <span data-editable="experience-years">15+</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  <span data-editable="experience-text">Années d'expérience</span>
                </div>
              </div>
            </Card>

            {/* Satisfaction Card */}
            <Card
              className={`absolute bottom-32 left-8 bg-card/90 backdrop-blur-sm border-border/50 p-6 shadow-xl transform transition-all duration-1000 delay-1400 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="font-semibold text-card-foreground">
                    <span data-editable="satisfaction-rate">98%</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span data-editable="satisfaction-text">Clients satisfaits</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <button
              onClick={scrollToFlotte}
              className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300 group"
              aria-label="Scroll to fleet section"
            >
              <span className="text-sm font-medium">
                <span data-editable="scroll-text">Découvrir</span>
              </span>
              <ChevronDown className="w-5 h-5 animate-bounce group-hover:animate-none group-hover:translate-y-1 transition-transform duration-300" />
            </button>
          </div>
        </div>

        {/* Mobile Image */}
        <div className="lg:hidden relative h-64 order-first">
          <img
            src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop&auto=format"
            alt="Luxury car rental"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/50" />
        </div>
      </div>
    </section>
  );
}
