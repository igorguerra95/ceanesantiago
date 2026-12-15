import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, CalendarCheck } from 'lucide-react';
import { CONTACT_INFO, HERO_STATS, IMAGES } from '@/src/data/therapyData';
import { CountUp, EditorialImage } from '@/src/components/ui/Primitives';

interface HeroProps {
  onContactClick: (areaId?: string) => void;
}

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

export function Hero({ onContactClick }: HeroProps) {
  const scrollToAreas = () => {
    const areasSection = document.getElementById('areas');
    if (areasSection) {
      areasSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="inicio"
      className="relative border-b border-border pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Composição editorial assimétrica em 12 colunas */}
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
                {CONTACT_INFO.fullTitle} · Atendimento Presencial e Online
              </motion.p>

              <motion.h1
                variants={heroItemVariants}
                className="mt-5 font-display text-[clamp(3rem,5.4vw,5.5rem)] leading-[0.98] font-medium tracking-[-0.03em] text-foreground"
              >
                Um espaço seguro para escutar o que pede cuidado.
              </motion.h1>

              <motion.p
                variants={heroItemVariants}
                className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
              >
                Psicoterapia acolhedora, ética e humana para ajudar você a atravessar
                momentos de ansiedade, tristeza ou conflitos nos vínculos com mais
                serenidade e clareza.
              </motion.p>

              <motion.div
                variants={heroItemVariants}
                className="mt-9 flex flex-wrap items-center gap-5"
              >
                <button
                  type="button"
                  onClick={() => onContactClick()}
                  className="inline-flex min-h-[48px] whitespace-nowrap shrink-0 items-center gap-3 rounded-sm bg-primary px-7 py-3.5 text-sm font-normal tracking-wide text-primary-foreground shadow-editorial transition-all duration-200 hover:-translate-y-0.5 hover:bg-obsidian-surface hover:shadow-editorial-hover"
                >
                  <CalendarCheck className="h-4 w-4 text-secondary" strokeWidth={1.5} />
                  <span>Entrar em contato</span>
                </button>

                <button
                  type="button"
                  onClick={scrollToAreas}
                  className="group inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center gap-2 border-b border-border pb-1 text-sm font-normal text-foreground transition-colors duration-200 hover:border-secondary hover:text-gold-text"
                >
                  <span>Conhecer áreas de atuação</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </button>
              </motion.div>
            </div>

            {/* Nota de confiança editorial no rodapé da coluna esquerda */}
            <motion.div
              variants={heroItemVariants}
              className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-6 text-xs text-muted-foreground sm:text-sm"
            >
              <span>Sigilo ético garantido</span>
              <span aria-hidden="true" className="text-secondary">
                ·
              </span>
              <span>Agendamento online facilitado</span>
              <span aria-hidden="true" className="text-secondary">
                ·
              </span>
              <span>Escuta acolhedora e personalizada</span>
            </motion.div>
          </motion.div>

          {/* Coluna direita: Retrato arquitetônico do consultório */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <figure className="flex h-full flex-col">
              <div className="relative flex-1 overflow-hidden rounded-sm border border-border bg-surface shadow-editorial">
                <EditorialImage
                  src={IMAGES.heroConsultorio}
                  alt="Consultório acolhedor de psicologia com poltrona clara, luz natural suave e detalhes em madeira e dourado"
                  fallbackTitle="Consultório Ceane Santiago"
                  aspectClassName="aspect-[3/4] lg:h-full lg:aspect-auto"
                  className="border-0"
                  priority
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian/55 via-obsidian/15 to-transparent"
                />
                <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between text-xs text-obsidian-foreground">
                  <span className="font-display text-base italic tracking-wide">
                    Paz, escuta e presença
                  </span>
                  <span className="h-px w-10 bg-secondary" aria-hidden="true" />
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-display italic text-sm">
                  Ambiente pensado para acolhimento e confidencialidade
                </span>
                <span className="tabular-nums">50 min</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Faixa de métricas em linha completa abaixo do split */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-2 gap-6 border-t border-border pt-10 lg:mt-20 lg:grid-cols-4 lg:gap-10"
        >
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="space-y-2">
              <p className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                <CountUp
                  target={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </p>
              <p className="max-w-[24ch] text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
