import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import {
  CONTACT_INFO,
  HERO_HIGHLIGHTS,
  IMAGES,
  getWhatsAppUrl,
} from '@/src/data/therapyData';
import { CountUp, EditorialImage } from '@/src/components/ui/Primitives';

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export function Hero() {
  const scrollToIdentification = () => {
    const section = document.getElementById('identificacao');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="inicio"
      className="relative border-b border-border pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* 1. Topo do site (primeira tela) */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <motion.p
                variants={heroItemVariants}
                className="text-xs font-bold tracking-[0.04em] text-gold-text sm:text-sm"
              >
                Terapia online em Belém e região · Para quem cuida de todo mundo
              </motion.p>

              <motion.h1
                variants={heroItemVariants}
                className="mt-5 font-display text-[clamp(2.85rem,5.2vw,5.25rem)] leading-[0.98] font-medium tracking-[-0.03em] text-primary"
              >
                Você dá conta de tudo.{' '}
                <span className="italic text-gold-text">
                  Mas quem cuida de você?
                </span>
              </motion.h1>

              <motion.p
                variants={heroItemVariants}
                className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
              >
                Para quem resolve, organiza, lembra de tudo e segura as pontas de
                todo mundo, e mesmo assim deita à noite com a cabeça a mil e a
                sensação de que nunca é suficiente. Aqui você pode, finalmente, baixar
                a guarda.
              </motion.p>

              <motion.div variants={heroItemVariants} className="mt-9 space-y-4">
                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] whitespace-nowrap shrink-0 items-center gap-3 rounded-sm bg-gradient-gold px-7 py-3.5 text-sm font-bold tracking-wide text-secondary-foreground shadow-gold-accent transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                    <span>Quero conversar com a Ceane</span>
                  </a>

                  <button
                    type="button"
                    onClick={scrollToIdentification}
                    className="group inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center gap-2 border-b border-border pb-1 text-sm font-normal text-foreground transition-colors duration-200 hover:border-secondary hover:text-gold-text"
                  >
                    <span>Talvez você se reconheça aqui</span>
                    <ArrowDownRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </button>
                </div>

                <p className="max-w-lg text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  Atendimento online, de onde você estiver. Primeiro contato pelo
                  WhatsApp, sem compromisso.
                </p>
              </motion.div>
            </div>

            {/* Nota discreta de acolhimento no rodapé do bloco */}
            <motion.div
              variants={heroItemVariants}
              className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-6 text-xs text-muted-foreground sm:text-sm"
            >
              <span>{CONTACT_INFO.regionLabel}</span>
              <span aria-hidden="true" className="text-secondary">
                ·
              </span>
              <span>Atendimento 100% online</span>
              <span aria-hidden="true" className="text-secondary">
                ·
              </span>
              <span>{CONTACT_INFO.credentialShort}</span>
            </motion.div>
          </motion.div>

          {/* Foto principal: Ceane Santiago, terapeuta, sorrindo, de blazer */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <figure className="flex h-full flex-col">
              <div className="relative flex-1 overflow-hidden rounded-sm border border-secondary/35 bg-surface shadow-editorial">
                <EditorialImage
                  src={IMAGES.heroBlazer}
                  alt="Ceane Santiago, terapeuta, sorrindo, de blazer"
                  fallbackTitle="Ceane Santiago, Terapeuta"
                  aspectClassName="aspect-[4/3] lg:h-full lg:aspect-auto"
                  imgClassName="object-[50%_20%]"
                  className="border-0"
                  priority
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian/80 via-obsidian/25 to-transparent"
                />
                <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between text-xs text-obsidian-foreground">
                  <span className="font-display text-lg italic tracking-wide">
                    {CONTACT_INFO.fullTitle}
                  </span>
                  <span className="h-px w-10 bg-secondary" aria-hidden="true" />
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-display text-sm italic">
                  Atendimento online para Belém, Ananindeua, Marituba e região
                </span>
                <span className="tabular-nums">50 min</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Faixa de destaques objetivos */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-2 gap-6 border-t border-border pt-10 lg:mt-20 lg:grid-cols-4 lg:gap-10"
        >
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-2">
              <p className="font-display text-3xl font-semibold tracking-tight text-gold-text sm:text-4xl">
                {'rawLabel' in item && item.rawLabel ? (
                  <span className="tabular-nums">{item.rawLabel}</span>
                ) : (
                  <CountUp
                    target={item.value}
                    prefix={'prefix' in item ? item.prefix : undefined}
                    suffix={'suffix' in item ? item.suffix : undefined}
                  />
                )}
              </p>
              <p className="max-w-[26ch] text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
