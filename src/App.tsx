import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from '@/src/components/Navbar';
import { Hero } from '@/src/components/Hero';
import { AreasSection } from '@/src/components/AreasSection';
import { AboutSection } from '@/src/components/AboutSection';
import { FaqSection } from '@/src/components/FaqSection';
import { ContactSection } from '@/src/components/ContactSection';
import { Footer } from '@/src/components/Footer';
import { WhatsAppFloat } from '@/src/components/WhatsAppFloat';

export default function App() {
  const [selectedArea, setSelectedArea] = useState<string | undefined>(undefined);

  const handleContactNavigation = (areaTitle?: string) => {
    if (areaTitle) {
      setSelectedArea(areaTitle);
    }
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
        >
          Pular para o conteúdo principal
        </a>

        <Navbar onContactClick={() => handleContactNavigation()} />

        <main id="conteudo-principal">
          <Hero onContactClick={() => handleContactNavigation()} />
          <AreasSection onSelectArea={(area) => handleContactNavigation(area)} />
          <AboutSection onContactClick={() => handleContactNavigation()} />
          <FaqSection onContactClick={() => handleContactNavigation()} />
          <ContactSection preselectedArea={selectedArea} />
        </main>

        <Footer />
        <WhatsAppFloat />
      </div>
    </MotionConfig>
  );
}
