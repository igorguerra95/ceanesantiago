import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, Quote, X } from 'lucide-react';
import {
  FEATURED_TESTIMONIAL_QUOTES,
  FOR_WHO_ITEMS,
  TESTIMONIAL_SCREENSHOTS,
} from '@/src/data/therapyData';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const totalSlides = TESTIMONIAL_SCREENSHOTS.length;
  const activeSlide = TESTIMONIAL_SCREENSHOTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
      }
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % totalSlides);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, totalSlides]);

  return (
    <>
      {/* 8. Depoimento */}
      <section
        id="depoimentos"
        className="border-b border-border bg-gradient-obsidian py-16 text-obsidian-foreground sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Coluna Esquerda: Trechos reais em destaque */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8 lg:col-span-6"
            >
              <div>
                <p className="text-xs font-bold tracking-[0.04em] text-gold-soft sm:text-sm">
                  07. Depoimentos reais
                </p>
                <h2 className="mt-3 font-display text-4xl leading-[1.06] font-medium text-obsidian-foreground sm:text-5xl">
                  O que dizem as pessoas que deram esse passo
                </h2>
              </div>

              <div className="space-y-6 divide-y divide-secondary/25">
                {FEATURED_TESTIMONIAL_QUOTES.map((quote, idx) => (
                  <blockquote
                    key={quote}
                    className={idx > 0 ? 'pt-6' : ''}
                  >
                    <Quote
                      className="mb-3 h-5 w-5 text-secondary"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <p className="font-display text-xl leading-snug italic text-obsidian-foreground sm:text-2xl">
                      {quote}
                    </p>
                  </blockquote>
                ))}
              </div>

              <p className="border-t border-secondary/25 pt-5 text-sm text-obsidian-muted">
                Paciente, depoimento compartilhado com autorização
              </p>
            </motion.div>

            {/* Coluna Direita: Carrossel interativo com todos os prints reais anexados */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="rounded-sm border border-secondary/35 bg-obsidian-surface p-5 shadow-editorial sm:p-6">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold text-gold-soft">
                      Mensagens enviadas por pacientes
                    </p>
                    <p className="mt-0.5 text-xs text-obsidian-muted">
                      {activeSlide.caption}
                    </p>
                  </div>

                  <span className="font-sans text-xs tabular-nums text-obsidian-muted">
                    0{activeIndex + 1} / 0{totalSlides}
                  </span>
                </div>

                {/* Quadro principal do carrossel */}
                <div className="relative overflow-hidden rounded-sm border border-secondary/25 bg-obsidian">
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Ampliar imagem do depoimento"
                    className="group relative flex h-[420px] w-full items-center justify-center bg-obsidian p-3 sm:h-[460px]"
                  >
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeSlide.id}
                        src={activeSlide.src}
                        alt={activeSlide.alt}
                        referrerPolicy="no-referrer"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        className="max-h-full w-auto max-w-full rounded-sm object-contain"
                      />
                    </AnimatePresence>

                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-sm border border-secondary/50 bg-obsidian/90 px-2.5 py-1.5 text-xs text-obsidian-foreground opacity-95 transition-opacity group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5 text-secondary" />
                      <span>Ampliar leitura</span>
                    </span>
                  </button>
                </div>

                {/* Controles e miniaturas */}
                <div className="mt-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Depoimento anterior"
                      className="flex h-11 w-11 items-center justify-center rounded-sm border border-secondary/35 bg-obsidian text-obsidian-foreground transition-colors hover:border-secondary hover:text-gold-soft"
                    >
                      <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Próximo depoimento"
                      className="flex h-11 w-11 items-center justify-center rounded-sm border border-secondary/35 bg-obsidian text-obsidian-foreground transition-colors hover:border-secondary hover:text-gold-soft"
                    >
                      <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
                    </button>
                  </div>

                  {/* Indicadores acessíveis */}
                  <div
                    role="tablist"
                    aria-label="Selecionar depoimento"
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    {TESTIMONIAL_SCREENSHOTS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeIndex}
                        aria-label={`Ver depoimento ${idx + 1}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2.5 rounded-full transition-all ${
                          idx === activeIndex
                            ? 'w-7 bg-secondary'
                            : 'w-2.5 bg-obsidian-muted/35 hover:bg-obsidian-muted'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 9. Para quem é */}
      <section
        id="para-quem-e"
        className="grain-surface border-b border-border py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <p className="text-xs font-bold tracking-[0.04em] text-gold-text sm:text-sm">
                08. Para quem é
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[1.06] font-medium text-primary sm:text-5xl">
                Esse espaço é para você se...
              </h2>
              <p className="mt-6 font-display text-2xl leading-snug italic text-gold-text sm:text-3xl">
                Você não precisa chegar no limite para merecer cuidado.
              </p>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-4 lg:col-span-7"
            >
              {FOR_WHO_ITEMS.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-baseline gap-4 rounded-sm border border-border bg-surface-elevated px-6 py-4 shadow-editorial"
                >
                  <span className="font-display text-xl font-semibold tabular-nums text-gold-text">
                    0{idx + 1}
                  </span>
                  <span className="text-base leading-relaxed text-foreground/95">
                    {item}
                  </span>
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      </section>

      {/* Lightbox acessível para leitura ampliada do print */}
      <AnimatePresence>
        {lightboxOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Visualização ampliada de depoimento"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxOpen(false)}
              className="fixed inset-0 bg-obsidian/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 flex max-h-[90vh] max-w-2xl flex-col items-center rounded-sm border border-secondary/40 bg-obsidian-surface p-4 text-obsidian-foreground shadow-editorial-hover"
            >
              <div className="mb-3 flex w-full items-center justify-between gap-4">
                <span className="text-xs text-obsidian-muted">
                  {activeSlide.caption} · 0{activeIndex + 1} / 0{totalSlides}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Fechar visualização ampliada"
                  className="flex h-10 w-10 items-center justify-center rounded-sm border border-secondary/35 text-obsidian-foreground hover:border-secondary"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>
              <img
                src={activeSlide.src}
                alt={activeSlide.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto max-w-full rounded-sm object-contain"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
