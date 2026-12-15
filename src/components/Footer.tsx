import React from 'react';
import { CONTACT_INFO, getWhatsAppUrl } from '@/src/data/therapyData';

export function Footer() {
  const scrollToSection = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-secondary/25 bg-obsidian py-12 text-obsidian-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 border-b border-secondary/20 pb-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <p className="font-display text-2xl font-semibold text-obsidian-foreground">
              {CONTACT_INFO.fullTitle}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-obsidian-muted">
              {CONTACT_INFO.tagline}
            </p>
            <p className="text-xs text-gold-soft">{CONTACT_INFO.credentialShort}</p>
          </div>

          <div className="space-y-2 text-sm md:col-span-3">
            <p className="font-bold text-obsidian-foreground">Navegação</p>
            <ul className="space-y-1.5">
              {[
                { label: 'Início', href: '#inicio' },
                { label: 'Identificação', href: '#identificacao' },
                { label: 'Como funciona', href: '#como-funciona' },
                { label: 'Sobre a Ceane', href: '#sobre' },
                { label: 'Depoimentos', href: '#depoimentos' },
                { label: 'Dúvidas frequentes', href: '#faq' },
                { label: 'Artigos', href: '#artigos' },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className="text-obsidian-muted transition-colors hover:text-gold-soft"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 text-sm md:col-span-4">
            <p className="font-bold text-obsidian-foreground">Contato</p>
            <p>
              WhatsApp:{' '}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="tabular-nums text-obsidian-foreground transition-colors hover:text-gold-soft"
              >
                {CONTACT_INFO.whatsappDisplay}
              </a>
            </p>
            <p>
              Instagram:{' '}
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-obsidian-foreground transition-colors hover:text-gold-soft"
              >
                {CONTACT_INFO.instagramHandle}
              </a>
            </p>
            <p className="text-xs text-obsidian-muted">
              {CONTACT_INFO.regionLabel} · Atendimento 100% online
            </p>
            <p className="text-xs text-obsidian-muted/80">
              {CONTACT_INFO.serviceCoverage}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-obsidian-muted sm:flex-row sm:items-center">
          <p>© 2026 Ceane Santiago. Todos os direitos reservados.</p>
          <p>
            Em situações de urgência emocional no Brasil, ligue gratuitamente para o
            CVV (188).
          </p>
        </div>
      </div>
    </footer>
  );
}
