import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import {
  HOW_IT_WORKS_STEPS,
  TRUST_MARKERS,
  WHAT_CHANGES_ITEMS,
  getWhatsAppUrl,
} from '@/src/data/therapyData';

export function HowItWorksSection() {
  return (
    <>
      {/* 5. Como funciona */}
      <section
        id="como-funciona"
        className="border-b border-border py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.04em] text-gold-text sm:text-sm">
                04. Como funciona
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[1.06] font-medium text-foreground sm:text-5xl lg:text-[3.4rem]">
                Como Voltar a Sentir Leveza, sem precisar ser forte o tempo todo
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Terapia não é só desabafar. É entender por que sua mente vive em
                alerta, de onde vem a necessidade de dar conta de tudo e aprender, na
                prática, a soltar esse peso. Tudo no seu ritmo, de onde você estiver.
              </p>
            </div>
          </motion.div>

          {/* 4 passos lado a lado */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((step, index) => (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-sm border border-border bg-surface-elevated p-7 shadow-editorial transition-all duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-editorial-hover"
              >
                <div>
                  <span className="font-display text-4xl font-semibold tabular-nums text-gold-text">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-medium text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {step.description}
                  </p>
                </div>
                <div className="mt-6 h-px w-10 bg-secondary/60" aria-hidden="true" />
              </motion.article>
            ))}
          </div>

          {/* Selos de confiança limpos abaixo dos passos (sem cápsulas/pills) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border pt-7 text-xs text-muted-foreground sm:text-sm"
          >
            {TRUST_MARKERS.map((marker) => (
              <div key={marker} className="flex items-center gap-2">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-secondary"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span>{marker}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. O que muda */}
      <section
        id="o-que-muda"
        className="grain-surface border-b border-border py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between lg:col-span-5"
            >
              <div>
                <p className="text-xs font-bold tracking-[0.04em] text-gold-text sm:text-sm">
                  05. O que muda
                </p>
                <h2 className="mt-3 font-display text-4xl leading-[1.06] font-medium text-foreground sm:text-5xl">
                  Imagine viver assim
                </h2>
                <p className="mt-6 font-display text-2xl leading-snug italic text-foreground/95 sm:text-3xl">
                  Não é sobre virar outra pessoa. É sobre voltar a ser você, com mais
                  leveza.
                </p>
              </div>

              <div className="mt-8">
                <a
                  href={getWhatsAppUrl(
                    'Oi, Ceane! Quero começar meu processo terapêutico e saber mais detalhes.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] whitespace-nowrap shrink-0 items-center gap-2 rounded-sm bg-gradient-gold px-7 py-3.5 text-sm font-bold tracking-wide text-secondary-foreground shadow-gold-accent transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                >
                  <span>Quero começar meu processo</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </div>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="divide-y divide-border border-y border-border lg:col-span-7"
            >
              {WHAT_CHANGES_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 py-4 sm:py-5"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-secondary/50 bg-surface text-secondary">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                  <span className="text-base leading-relaxed text-foreground sm:text-lg">
                    {item}
                  </span>
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      </section>
    </>
  );
}
