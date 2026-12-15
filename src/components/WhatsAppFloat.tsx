import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '@/src/data/therapyData';

export function WhatsAppFloat() {
  const whatsappUrl = `https://wa.me/${CONTACT_INFO.phoneDigits}?text=${encodeURIComponent(
    'Olá, Ceane! Gostaria de saber mais sobre o agendamento de consulta.'
  )}`;

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Conversar pelo WhatsApp no número ${CONTACT_INFO.phoneDisplay}`}
        className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-editorial-hover transition-transform duration-200 hover:scale-105 sm:h-13 sm:w-13"
      >
        {/* Pulse discreto solicitado */}
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-ping rounded-full bg-whatsapp/35"
          style={{ animationDuration: '2.8s' }}
        />
        <MessageCircle className="relative z-10 h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.75} />

        {/* Rótulo discreto no hover em desktop */}
        <span className="pointer-events-none absolute right-15 hidden whitespace-nowrap rounded-sm border border-obsidian-surface bg-obsidian px-3 py-1.5 text-xs text-obsidian-foreground opacity-0 shadow-editorial transition-opacity duration-200 group-hover:opacity-100 md:block">
          WhatsApp · {CONTACT_INFO.phoneDisplay}
        </span>
      </a>
    </div>
  );
}
