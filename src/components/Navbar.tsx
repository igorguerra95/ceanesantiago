import React, { useState } from 'react';
import { Menu, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, getWhatsAppUrl } from '@/src/data/therapyData';
import { BrandSignature, Sheet } from '@/src/components/ui/Primitives';

const HEADER_NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Artigos', href: '#artigos' },
  { label: 'Dúvidas', href: '#faq' },
];

const DRAWER_NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Identificação', href: '#identificacao' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Sobre a Ceane', href: '#sobre' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Para quem é', href: '#para-quem-e' },
  { label: 'Dúvidas frequentes', href: '#faq' },
  { label: 'Artigos', href: '#artigos' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string, fromDrawer = false) => {
    if (fromDrawer) {
      document.body.style.overflow = '';
      setMobileMenuOpen(false);
    }

    const scrollToTarget = () => {
      const target = document.querySelector(href);
      if (target) {
        const headerOffset = window.innerWidth >= 768 ? 80 : 64;
        const elementTop = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: Math.max(0, elementTop - headerOffset),
          behavior: 'smooth',
        });
      }
    };

    if (fromDrawer) {
      window.setTimeout(scrollToTarget, 120);
    } else {
      scrollToTarget();
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 md:h-20 lg:px-10">
          {/* Zona 1: Marca dourada ornamental com subtítulo Terapeuta TRG */}
          <a
            href="#inicio"
            aria-label="Ceane Santiago — Terapeuta TRG"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#inicio');
            }}
            className="whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.015]"
          >
            <BrandSignature size="header" />
          </a>

          {/* Zona 2: 5 links concisos em linha única */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 md:flex lg:gap-9"
          >
            {HEADER_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="group relative whitespace-nowrap shrink-0 py-1 text-sm font-normal tracking-wide text-muted-foreground transition-colors duration-200 hover:text-foreground"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-secondary transition-transform duration-200 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zona 3: Ação principal única + Gatilho drawer mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden whitespace-nowrap shrink-0 items-center gap-2 rounded-sm bg-gradient-gold px-5 py-2.5 text-sm font-bold tracking-wide text-secondary-foreground shadow-gold-accent transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 md:inline-flex"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
              <span>Quero conversar com a Ceane</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-11 w-11 touch-manipulation items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:bg-surface md:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Menu Mobile com Sheet / Drawer montado via Portal fora do header */}
      <Sheet
        open={mobileMenuOpen}
        onOpenChange={setMobileMenuOpen}
        title={CONTACT_INFO.brandName}
      >
        <nav aria-label="Menu móvel" className="flex flex-col gap-1">
          {DRAWER_NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href, true);
              }}
              className="flex min-h-[48px] touch-manipulation items-center justify-between border-b border-border/70 py-3 font-display text-2xl font-medium text-foreground transition-colors hover:text-gold-text"
            >
              <span>{link.label}</span>
              <span className="font-sans text-xs tabular-nums text-muted-foreground">
                0{index + 1}
              </span>
            </a>
          ))}
        </nav>

        <div className="mt-8 space-y-4 border-t border-border pt-6">
          <div className="space-y-1 text-sm text-muted-foreground">
            <p className="font-display text-xl font-semibold text-gold-foil">
              {CONTACT_INFO.brandName}
            </p>
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold-soft">
              {CONTACT_INFO.subtitleRole}
            </p>
            <p className="pt-1">{CONTACT_INFO.credentialShort}</p>
            <p>{CONTACT_INFO.regionLabel}</p>
            <p className="tabular-nums">{CONTACT_INFO.whatsappDisplay}</p>
            <p>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-text underline-offset-4 hover:underline"
              >
                {CONTACT_INFO.instagramHandle}
              </a>
            </p>
          </div>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="flex min-h-[48px] w-full touch-manipulation items-center justify-center gap-2 rounded-sm bg-gradient-gold px-6 py-3 text-sm font-bold tracking-wide text-secondary-foreground shadow-gold-accent transition-all hover:brightness-105"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
            <span>Quero conversar com a Ceane</span>
          </a>
        </div>
      </Sheet>
    </>
  );
}
