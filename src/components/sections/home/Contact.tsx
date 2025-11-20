'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Adresse',
      content: '123 Avenue des Champs-Élysées, 75008 Paris, France',
      link: 'https://maps.google.com',
    },
    {
      icon: Phone,
      title: 'Téléphone',
      content: '+33 1 42 86 83 00',
      link: 'tel:+33142868300',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'contact@autolux.fr',
      link: 'mailto:contact@autolux.fr',
    },
    {
      icon: Clock,
      title: 'Horaires',
      content: 'Lun-Dim: 7h00 - 22h00',
      link: null,
    },
  ];

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">Contactez-nous</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">
              Notre équipe est à votre disposition 7j/7 pour vous accompagner dans votre projet de
              location. Réservez dès maintenant ou demandez un devis personnalisé.
            </span>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <Card className="bg-card border-border shadow-lg">
            <CardHeader className="pb-8">
              <CardTitle className="text-2xl font-semibold text-card-foreground">
                <span data-editable="formTitle">Demande de devis</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <div className="text-center py-12">
                  <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-card-foreground mb-2">
                    Message envoyé !
                  </h3>
                  <p className="text-muted-foreground">
                    Nous vous répondrons dans les plus brefs délais.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  data-form-id="691ebc34c643ed5cb5cda666"
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-card-foreground font-medium">
                        Nom complet *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="bg-background border-input focus:ring-ring"
                        placeholder="Votre nom"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-card-foreground font-medium">
                        Email *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-background border-input focus:ring-ring"
                        placeholder="votre@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-card-foreground font-medium">
                        Téléphone
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="bg-background border-input focus:ring-ring"
                        placeholder="+33 1 23 45 67 89"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject" className="text-card-foreground font-medium">
                        Sujet *
                      </Label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="bg-background border-input focus:ring-ring"
                        placeholder="Objet de votre demande"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-card-foreground font-medium">
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      className="bg-background border-input focus:ring-ring min-h-[120px] resize-none"
                      placeholder="Décrivez votre projet de location : dates, type de véhicule souhaité, destination..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-lg font-medium transition-all duration-200"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Envoi en cours...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Send className="w-5 h-5" />
                        Envoyer ma demande
                      </div>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact Information & Map */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="grid gap-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                const content = (
                  <Card
                    key={index}
                    className="bg-card border-border hover:shadow-md transition-shadow duration-200"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-lg">
                          <IconComponent className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-card-foreground mb-1">
                            <span data-editable={`contact-${index}-title`}>{info.title}</span>
                          </h3>
                          <p className="text-muted-foreground">
                            <span data-editable={`contact-${index}-content`}>{info.content}</span>
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );

                return info.link ? (
                  <a
                    key={index}
                    href={info.link}
                    target={info.link.startsWith('http') ? '_blank' : undefined}
                    rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="block hover:scale-[1.02] transition-transform duration-200"
                  >
                    {content}
                  </a>
                ) : (
                  content
                );
              })}
            </div>

            {/* Map Placeholder */}
            <Card className="bg-card border-border overflow-hidden">
              <div className="relative h-64 bg-muted">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=400&fit=crop&crop=center"
                  alt="Localisation AutoLux Paris"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                  <div className="bg-card/95 backdrop-blur-sm p-4 rounded-lg text-center">
                    <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="font-semibold text-card-foreground">
                      <span data-editable="mapTitle">Notre agence à Paris</span>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <span data-editable="mapSubtitle">Cliquez pour ouvrir dans Maps</span>
                    </p>
                  </div>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0"
                  aria-label="Ouvrir la localisation dans Google Maps"
                />
              </div>
            </Card>

            {/* Emergency Contact */}
            <Card className="bg-accent border-border">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Phone className="w-5 h-5 text-accent-foreground" />
                  <h3 className="font-semibold text-accent-foreground">
                    <span data-editable="emergencyTitle">Assistance 24h/24</span>
                  </h3>
                </div>
                <p className="text-accent-foreground/80 mb-4">
                  <span data-editable="emergencyDescription">
                    En cas d'urgence ou de panne, notre équipe d'assistance est disponible 24h/24 et
                    7j/7.
                  </span>
                </p>
                <Button
                  variant="secondary"
                  className="bg-background text-foreground hover:bg-background/90"
                  asChild
                >
                  <a href="tel:+33142868300">
                    <Phone className="w-4 h-4 mr-2" />
                    <span data-editable="emergencyPhone">+33 1 42 86 83 00</span>
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
