import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '@/src/data/therapyData';

interface FaqSectionProps {
  onContactClick: (areaId?: string) => void;
}

export function FaqSection({ onContactClick }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="border-b border-border py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Coluna esquerda: Título e convite */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-bold tracking-[0.04em] text-gold-text sm:text-sm">
              03. Dúvidas Frequentes
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.08] font-medium text-foreground sm:text-5xl">
              Respostas claras antes do seu primeiro encontro
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Dar o primeiro passo para iniciar a psicoterapia pode despertar dúvidas
              naturais. Reunimos aqui as perguntas mais comuns sobre o formato das
              sessões, sigilo e agendamento.
            </p>

            <div className="mt-8 border-t border-border pt-7">
              <p className="text-sm text-muted-foreground">
                Prefere conversar diretamente sobre a sua necessidade?
              </p>
              <button
                type="button"
                onClick={() => onContactClick()}
                className="mt-4 inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center gap-2 rounded-sm border border-secondary/70 px-5 py-2.5 text-sm font-normal text-foreground transition-colors duration-200 hover:bg-secondary hover:text-secondary-foreground"
              >
                <span>Entrar em contato</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </motion.div>

          {/* Coluna direita: Accordion acessível */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="divide-y divide-border border-y border-border lg:col-span-7"
          >
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-1">
                  <h3>
                    <button
                      type="button"
                      id={`faq-trigger-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => toggleItem(item.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-gold-text"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-sans text-xs tabular-nums text-gold-text">
                          0{index + 1}
                        </span>
                        <span className="font-display text-xl font-medium text-foreground sm:text-2xl">
                          {item.question}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-border text-foreground"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4 text-gold-text" strokeWidth={1.5} />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={1.5} />
                        )}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${item.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pl-8 pr-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
