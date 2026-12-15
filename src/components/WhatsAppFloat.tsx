import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO, getWhatsAppUrl } from '@/src/data/therapyData';

export function WhatsAppFloat() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Falar com Ceane Santiago no WhatsApp ${CONTACT_INFO.whatsappDisplay}`}
        className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-editorial-hover transition-transform duration-200 hover:scale-105 sm:h-13 sm:w-13"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-ping rounded-full bg-whatsapp/35"
          style={{ animationDuration: '2.8s' }}
        />
        <MessageCircle className="relative z-10 h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.75} />

        <span className="pointer-events-none absolute right-15 hidden whitespace-nowrap rounded-sm border border-secondary/40 bg-obsidian px-3 py-1.5 text-xs text-obsidian-foreground opacity-0 shadow-editorial transition-opacity duration-200 group-hover:opacity-100 md:block">
          WhatsApp · {CONTACT_INFO.whatsappDisplay}
        </span>
      </a>
    </div>
  );
}
