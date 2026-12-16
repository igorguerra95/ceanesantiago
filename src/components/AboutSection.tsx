import React from 'react';
import { motion } from 'motion/react';
import { Instagram, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, IMAGES, getWhatsAppUrl } from '@/src/data/therapyData';
import { BrandSignature, EditorialImage } from '@/src/components/ui/Primitives';

export function AboutSection() {
  return (
    <section id="sobre" className="border-b border-border py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* 7. Sobre a Ceane */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Retrato oficial com jaleco Terapeuta TRG · CITRG 20.447 */}
          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-sm border border-secondary/35 bg-surface shadow-editorial">
              <EditorialImage
                src={IMAGES.retratoOficial}
                alt="Ceane Santiago, Terapeuta TRG, registro CITRG 20.447"
                fallbackTitle="Ceane Santiago · Terapeuta TRG"
                aspectClassName="aspect-[3/4]"
                imgClassName="object-top"
                className="border-0"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between text-xs text-muted-foreground sm:text-sm">
              <div className="flex flex-col">
                <span className="font-display text-lg font-semibold italic text-gold-foil">
                  {CONTACT_INFO.brandName}
                </span>
                <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-gold-soft">
                  {CONTACT_INFO.subtitleRole}
                </span>
              </div>
              <span className="tabular-nums text-gold-text">CITRG nº 20.447</span>
            </figcaption>
          </motion.figure>

          {/* Texto em primeira pessoa e assinatura */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <p className="text-xs font-bold tracking-[0.04em] text-gold-text sm:text-sm">
              06. Sobre a Ceane
            </p>
            <h2 className="font-display text-4xl leading-[1.06] font-medium text-foreground sm:text-5xl lg:text-[3.4rem]">
              Prazer, eu sou a{' '}
              <span className="italic font-semibold text-gold-foil">
                Ceane Santiago
              </span>
            </h2>

            <div className="space-y-5 pt-1 text-base leading-[1.85] text-muted-foreground sm:text-lg">
              <p className="drop-cap text-foreground/95">
                Sou terapeuta e acompanho pessoas que cuidam de todo mundo e, no
                meio do caminho, esqueceram de cuidar de si.
              </p>

              <p>
                No meu consultório, ninguém precisa chegar com tudo resolvido, ser
                forte ou ter as palavras certas. Você pode chegar no seu limite, com
                a cabeça cheia, sem saber por onde começar. A gente começa exatamente
                de onde você está.
              </p>

              <p>
                Meu trabalho é te ajudar a entender o que está por trás desse peso e a
                construir, no seu ritmo, uma vida com mais leveza, sem precisar ser
                forte o tempo todo.
              </p>
            </div>

            {/* Formação e registro profissional */}
            <div className="rounded-sm border border-border bg-surface-elevated p-6 shadow-editorial">
              <p className="text-xs font-bold text-gold-text">
                Formação e registro profissional
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground sm:text-base">
                {CONTACT_INFO.credentialFull}
              </p>
              <p className="mt-2 text-xs text-muted-foreground sm:text-sm">
                Atendimento online para {CONTACT_INFO.serviceCoverage}.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-border pt-6">
              <div>
                <BrandSignature size="lg" />
                <p className="mt-2 text-xs text-muted-foreground">
                  Registro profissional · CITRG nº 20.447
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] whitespace-nowrap shrink-0 items-center gap-2 rounded-sm border border-secondary/45 bg-surface-elevated px-5 py-3 text-sm font-normal text-foreground transition-colors duration-200 hover:border-secondary hover:text-gold-text"
                >
                  <Instagram className="h-4 w-4 text-secondary" strokeWidth={1.75} />
                  <span>Instagram</span>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] whitespace-nowrap shrink-0 items-center gap-2 rounded-sm bg-gradient-gold px-6 py-3 text-sm font-bold tracking-wide text-secondary-foreground shadow-gold-accent transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                  <span>Quero conversar com a Ceane</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
