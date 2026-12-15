import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { IMAGES, SPECIALTY_AREAS } from '@/src/data/therapyData';
import { EditorialImage } from '@/src/components/ui/Primitives';

interface AreasSectionProps {
  onSelectArea: (areaTitle: string) => void;
}

export function AreasSection({ onSelectArea }: AreasSectionProps) {
  const featuredArea = SPECIALTY_AREAS[0];
  const secondaryAreas = SPECIALTY_AREAS.slice(1);

  return (
    <section id="areas" className="border-b border-border py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Cabeçalho editorial da seção */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.04em] text-gold-text sm:text-sm">
              01. Áreas de Atuação
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] font-medium text-foreground sm:text-5xl lg:text-[3.5rem]">
              Cuidado clínico para cada travessia emocional
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-muted-foreground">
              Cada demanda emocional pede um olhar atento e singular. Atuo com
              psicoterapia voltada a adultos e casais que buscam alívio, compreensão
              profunda e mudanças sustentáveis.
            </p>
          </div>
        </motion.div>

        {/* Bento-Grid Assimétrico em 12 Colunas */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12">
          {/* Card Destaque (7 colunas, superfície Obsidian #0F172A + Dourado #D4AF37) */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="group grid grid-cols-1 overflow-hidden rounded-sm border border-secondary/35 bg-gradient-obsidian text-obsidian-foreground shadow-editorial transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial-hover md:grid-cols-12 lg:col-span-7"
          >
            <div className="flex flex-col justify-between p-7 sm:p-9 md:col-span-7">
              <div>
                <div className="flex items-center gap-2 text-xs text-obsidian-muted">
                  <span className="tabular-nums text-secondary">{featuredArea.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArea.modalityNote}</span>
                </div>

                <h3 className="mt-4 font-display text-3xl leading-tight font-medium text-obsidian-foreground sm:text-4xl">
                  {featuredArea.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-obsidian-muted sm:text-base">
                  {featuredArea.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-obsidian-surface pt-5">
                  {featuredArea.outcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-obsidian-foreground/90"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                        strokeWidth={1.75}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onSelectArea(featuredArea.title)}
                  className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center gap-2 rounded-sm bg-gradient-gold px-5 py-2.5 text-sm font-bold text-secondary-foreground shadow-gold-accent transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span>Entrar em contato</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            <div className="relative min-h-[240px] md:col-span-5">
              <EditorialImage
                src={IMAGES.areaDetalhe}
                alt="Mesa de travertino com duas xícaras de chá e caderno de anotações sob luz suave no consultório"
                fallbackTitle="Acolhimento e Calma"
                aspectClassName="aspect-[4/3] md:h-full md:aspect-auto"
                className="border-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian/40 via-transparent to-transparent md:from-obsidian/55"
              />
            </div>
          </motion.article>

          {/* Segundo Card (5 colunas) */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-sm border border-border bg-surface-elevated p-7 shadow-editorial transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial-hover sm:p-9 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="tabular-nums text-gold-text">{secondaryAreas[0].number}</span>
                <span aria-hidden="true">·</span>
                <span>{secondaryAreas[0].modalityNote}</span>
              </div>

              <h3 className="mt-4 font-display text-3xl leading-tight font-medium text-foreground">
                {secondaryAreas[0].title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {secondaryAreas[0].description}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                {secondaryAreas[0].outcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-foreground/90"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-text"
                      strokeWidth={1.75}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onSelectArea(secondaryAreas[0].title)}
                className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center gap-2 rounded-sm border border-primary px-5 py-2.5 text-sm font-normal text-foreground transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
              >
                <span>Entrar em contato</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </motion.article>

          {/* Terceiro Card (5 colunas) */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-sm border border-border bg-surface-elevated p-7 shadow-editorial transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial-hover sm:p-9 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="tabular-nums text-gold-text">{secondaryAreas[1].number}</span>
                <span aria-hidden="true">·</span>
                <span>{secondaryAreas[1].modalityNote}</span>
              </div>

              <h3 className="mt-4 font-display text-3xl leading-tight font-medium text-foreground">
                {secondaryAreas[1].title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {secondaryAreas[1].description}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                {secondaryAreas[1].outcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-foreground/90"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-text"
                      strokeWidth={1.75}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onSelectArea(secondaryAreas[1].title)}
                className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center gap-2 rounded-sm border border-primary px-5 py-2.5 text-sm font-normal text-foreground transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
              >
                <span>Entrar em contato</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </motion.article>

          {/* Quarto Card (7 colunas) */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-sm border border-border bg-surface p-7 shadow-editorial transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial-hover sm:p-9 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="tabular-nums text-gold-text">{secondaryAreas[2].number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{secondaryAreas[2].modalityNote}</span>
                </div>

                <h3 className="mt-4 font-display text-3xl leading-tight font-medium text-foreground sm:text-4xl">
                  {secondaryAreas[2].title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {secondaryAreas[2].description}
                </p>
              </div>

              <div className="flex flex-col justify-between border-t border-border pt-5 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-7">
                <ul className="space-y-3">
                  {secondaryAreas[2].outcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-foreground/90"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-text"
                        strokeWidth={1.75}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onSelectArea(secondaryAreas[2].title)}
                    className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center gap-2 rounded-sm bg-gradient-gold px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-gold-accent transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                  >
                    <span>Entrar em contato</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
