import React from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from '@/src/components/Navbar';
import { Hero } from '@/src/components/Hero';
import { IdentificationAndCostSection } from '@/src/components/IdentificationAndCostSection';
import { HowItWorksSection } from '@/src/components/HowItWorksSection';
import { AboutSection } from '@/src/components/AboutSection';
import { TestimonialsSection } from '@/src/components/TestimonialsSection';
import { FaqSection } from '@/src/components/FaqSection';
import { ArticlesSection } from '@/src/components/ArticlesSection';
import { ContactSection } from '@/src/components/ContactSection';
import { Footer } from '@/src/components/Footer';
import { WhatsAppFloat } from '@/src/components/WhatsAppFloat';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
        >
          Pular para o conteúdo principal
        </a>

        <Navbar />

        <main id="conteudo-principal">
          <Hero />
          <IdentificationAndCostSection />
          <HowItWorksSection />
          <AboutSection />
          <TestimonialsSection />
          <FaqSection />
          <ArticlesSection />
          <ContactSection />
        </main>

        <Footer />
        <WhatsAppFloat />
      </div>
    </MotionConfig>
  );
}
