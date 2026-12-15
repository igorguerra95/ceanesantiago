import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CLINICAL_PILLARS, IMAGES } from '@/src/data/therapyData';
import { EditorialImage } from '@/src/components/ui/Primitives';

interface AboutSectionProps {
  onContactClick: (areaId?: string) => void;
}

export function AboutSection({ onContactClick }: AboutSectionProps) {
  return (
    <section
      id="sobre"
      className="grain-surface border-b border-border py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Cabeçalho da seção */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-bold tracking-[0.04em] text-gold-text sm:text-sm">
            02. Sobre e Abordagem Clínica
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-4xl leading-[1.06] font-medium text-foreground sm:text-5xl lg:text-[3.5rem]">
            Uma prática guiada pela delicadeza da escuta e pelo rigor clínico
          </h2>
        </motion.div>

        {/* Grid editorial assimétrico: Retrato 5 colunas + Narrativa 7 colunas */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-sm border border-border bg-surface shadow-editorial">
              <EditorialImage
                src={IMAGES.ceaneRetrato}
                alt="Retrato de Ceane Santiago, psicóloga clínica, sorrindo com serenidade no consultório"
                fallbackTitle="Ceane Santiago"
                aspectClassName="aspect-[3/4]"
                className="border-0"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
              <span className="font-display text-sm italic">
                Ceane Santiago · Psicóloga Clínica
              </span>
              <span>Presencial e Online</span>
            </figcaption>
          </motion.figure>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <p className="drop-cap max-w-prose text-base leading-[1.8] text-foreground/90 sm:text-lg">
              Acredito que procurar terapia é um gesto de coragem e cuidado consigo.
              Ao longo de mais de uma década de escuta clínica, acompanhei pessoas
              que chegavam exaustas por tentar sustentar tudo sozinhas e encontraram,
              no vínculo terapêutico, um território seguro para reorganizar afetos,
              escolhas e limites.
            </p>

            <p className="max-w-prose text-base leading-[1.8] text-muted-foreground sm:text-lg">
              Minha atuação integra fundamentos da psicologia clínica baseada em
              evidências com uma perspectiva humanista centrada na singularidade de
              cada paciente. Não trabalhamos com respostas padronizadas: investigamos
              sua história, compreendemos como os sintomas se formaram e construímos
              estratégias possíveis para o seu cotidiano.
            </p>

            <p className="max-w-prose text-base leading-[1.8] text-muted-foreground sm:text-lg">
              Seja no consultório ou pela telepsicologia, meu compromisso permanece o
              mesmo — oferecer presença genuína, sigilo absoluto e um ritmo de
              caminhada que respeite quem você é hoje.
            </p>

            {/* Pilares clínicos em grade editorial limpa */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-3">
              {CLINICAL_PILLARS.map((pillar) => (
                <div key={pillar.number} className="space-y-2">
                  <span className="font-display text-2xl font-semibold tabular-nums text-gold-text">
                    {pillar.number}
                  </span>
                  <h3 className="font-display text-xl font-semibold leading-snug text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onContactClick()}
                className="inline-flex min-h-[48px] whitespace-nowrap shrink-0 items-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-normal tracking-wide text-primary-foreground shadow-editorial transition-all duration-200 hover:-translate-y-0.5 hover:bg-obsidian-surface hover:shadow-editorial-hover"
              >
                <span>Entrar em contato</span>
                <ArrowUpRight className="h-4 w-4 text-secondary" strokeWidth={1.5} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Faixa arquitetônica + Citação editorial com divisores hairline */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid grid-cols-1 items-center gap-8 border-t border-border pt-14 lg:mt-24 lg:grid-cols-12 lg:gap-12"
        >
          <div className="overflow-hidden rounded-sm border border-border shadow-editorial lg:col-span-7">
            <EditorialImage
              src={IMAGES.espacoLuz}
              alt="Espaço terapêutico amplo com iluminação natural dourada, madeira e poltronas confortáveis"
              fallbackTitle="Espaço de Acolhimento"
              aspectClassName="aspect-[16/9]"
              className="border-0"
            />
          </div>

          <blockquote className="space-y-5 border-y border-border py-8 lg:col-span-5">
            <p className="font-display text-2xl leading-snug italic text-foreground sm:text-3xl">
              “Quando encontramos alguém capaz de escutar sem pressa nem julgamento,
              o que antes parecia peso passa a ganhar palavra, contorno e direção.”
            </p>
            <footer className="flex items-center gap-3 text-xs font-bold tracking-wide text-gold-text">
              <span className="h-px w-8 bg-secondary" aria-hidden="true" />
              <span>Ceane Santiago · Psicologia Clínica</span>
            </footer>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
