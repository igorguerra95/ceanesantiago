import React from 'react';
import { motion } from 'motion/react';
import { Globe, MessageCircle, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO, getWhatsAppUrl } from '@/src/data/therapyData';

export function ContactSection() {
  return (
    <section
      id="contato"
      className="bg-gradient-obsidian py-20 text-obsidian-foreground sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-10">
        {/* 11. Chamada final */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-sm border border-secondary/35 bg-surface-elevated/70 p-8 shadow-editorial-hover sm:p-14 lg:p-16"
        >
          <p className="text-xs font-bold tracking-[0.04em] text-gold-text sm:text-sm">
            10. Próximo passo
          </p>

          <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl leading-[1.06] font-medium text-foreground sm:text-5xl lg:text-[3.6rem]">
            Você cuidou de todo mundo até aqui. Agora é a sua vez.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Você não precisa ter todas as respostas para dar o primeiro passo. Só
            precisa de uma conversa. Me chama no WhatsApp e me conta o que você está
            vivendo.
          </p>

          <div className="mt-9 flex flex-col items-center gap-4">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] whitespace-nowrap shrink-0 items-center justify-center gap-3 rounded-sm bg-gradient-gold px-8 py-4 text-base font-bold tracking-wide text-primary-foreground shadow-gold-accent transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
            >
              <MessageCircle className="h-5 w-5" strokeWidth={1.75} />
              <span>Falar com a Ceane no WhatsApp</span>
            </a>

            <p className="max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Resposta em até 24 horas. Atendimento online para todo o Brasil e para
              quem mora no exterior.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-border pt-7 text-xs text-muted-foreground sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <Globe className="h-4 w-4 text-secondary" strokeWidth={1.5} />
              <span>Horários adaptados ao seu fuso</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-secondary" strokeWidth={1.5} />
              <span>{CONTACT_INFO.credentialShort}</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
