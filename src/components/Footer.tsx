import React from 'react';
import { CONTACT_INFO } from '@/src/data/therapyData';

export function Footer() {
  const scrollToSection = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-obsidian-surface bg-obsidian py-12 text-obsidian-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 border-b border-obsidian-surface pb-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <p className="font-display text-2xl font-semibold text-obsidian-foreground">
              {CONTACT_INFO.fullTitle}
            </p>
            <p className="max-w-sm text-sm leading-relaxed">
              Psicologia clínica dedicada ao acolhimento ético, escuta qualificada e
              cuidado emocional para adultos e casais.
            </p>
          </div>

          <div className="space-y-2 text-sm md:col-span-3">
            <p className="font-bold text-obsidian-foreground">Navegação</p>
            <ul className="space-y-1.5">
              {[
                { label: 'Início', href: '#inicio' },
                { label: 'Áreas de atuação', href: '#areas' },
                { label: 'Sobre', href: '#sobre' },
                { label: 'Dúvidas frequentes', href: '#faq' },
                { label: 'Contato', href: '#contato' },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className="transition-colors hover:text-secondary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 text-sm md:col-span-4">
            <p className="font-bold text-obsidian-foreground">Consultório</p>
            <p>Endereço: {CONTACT_INFO.address}</p>
            <p className="tabular-nums">Telefone: {CONTACT_INFO.phoneDisplay}</p>
            <p>Horário: {CONTACT_INFO.hours}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {CONTACT_INFO.fullTitle}. Todos os direitos
            reservados.
          </p>
          <p>
            Em situações de crise aguda ou urgência emocional, procure atendimento
            médico ou ligue gratuitamente para o CVV (188).
          </p>
        </div>
      </div>
    </footer>
  );
}
