import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { X } from 'lucide-react';

interface CountUpProps {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

export function CountUp({
  target,
  prefix = '',
  suffix = '',
  duration = 1400,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayValue(target);
      return;
    }

    let animationFrameId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isInView, target, duration]);

  const formatted = new Intl.NumberFormat('pt-BR').format(displayValue);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: React.ReactNode;
}

export function Sheet({ open, onOpenChange, title, children }: SheetProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onOpenChange(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onOpenChange]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex h-dvh w-screen justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-obsidian/75 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-dvh w-[min(86vw,360px)] flex-col border-l border-border bg-background px-6 py-6 shadow-editorial-hover"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-border pb-4">
              <BrandSignature size="header" />
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Fechar menu de navegação"
                className="flex h-11 w-11 touch-manipulation items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-surface"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
            <div className="mt-6 flex flex-1 flex-col justify-between overflow-y-auto overscroll-contain pb-4">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

interface ImageFrameProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = '',
  aspectClassName = 'aspect-[3/4]',
  priority = false,
}: ImageFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden border border-border bg-surface ${aspectClassName} ${className}`}
    >
      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-obsidian p-8 text-center text-obsidian-foreground">
          <span className="font-display text-2xl italic text-secondary">
            {fallbackTitle}
          </span>
          <span className="mt-2 text-xs text-obsidian-muted">
            Ceane Santiago · Terapeuta TRG
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.02] ${imgClassName}`}
        />
      )}
    </div>
  );
}

interface BrandSignatureProps {
  size?: 'header' | 'overlay' | 'lg';
  align?: 'left' | 'center';
  className?: string;
}

function GoldSparkle({ className = 'h-2.5 w-2.5' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={`shrink-0 text-gold-soft ${className}`}
    >
      <path
        d="M8 0.5L9.7 6.3L15.5 8L9.7 9.7L8 15.5L6.3 9.7L0.5 8L6.3 6.3L8 0.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BrandSignature({
  size = 'header',
  align = 'left',
  className = '',
}: BrandSignatureProps) {
  const isCenter = align === 'center';

  if (size === 'header') {
    return (
      <span
        className={`inline-flex flex-col ${
          isCenter ? 'items-center text-center' : 'items-start text-left'
        } ${className}`}
      >
        <span className="inline-flex items-center gap-1.5">
          <GoldSparkle className="h-2.5 w-2.5 opacity-90" />
          <span className="font-display text-[1.42rem] leading-none font-semibold tracking-[0.015em] text-gold-foil md:text-[1.72rem]">
            Ceane Santiago
          </span>
          <GoldSparkle className="h-2 w-2 opacity-75" />
        </span>
        <span className="mt-1 flex w-full items-center gap-2">
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-secondary/80 via-secondary/45 to-transparent"
          />
          <span className="text-[9.5px] leading-none font-bold tracking-[0.26em] uppercase text-gold-soft md:text-[10px]">
            Terapeuta TRG
          </span>
          <span
            aria-hidden="true"
            className="h-px w-4 bg-gradient-to-l from-secondary/80 to-transparent"
          />
        </span>
      </span>
    );
  }

  if (size === 'overlay') {
    return (
      <div
        className={`inline-flex flex-col ${
          isCenter ? 'items-center text-center' : 'items-start text-left'
        } ${className}`}
      >
        <div className="inline-flex items-center gap-2">
          <GoldSparkle className="h-3 w-3" />
          <span className="font-display text-2xl leading-none font-semibold italic tracking-[0.02em] text-gold-foil sm:text-[1.7rem]">
            Ceane Santiago
          </span>
          <GoldSparkle className="h-2.5 w-2.5 opacity-80" />
        </div>
        <div className="mt-1.5 flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-px w-6 bg-gradient-to-r from-secondary to-secondary/30"
          />
          <span className="text-[10px] leading-none font-bold tracking-[0.26em] uppercase text-gold-soft">
            Terapeuta TRG
          </span>
          <span
            aria-hidden="true"
            className="h-px w-8 bg-gradient-to-r from-secondary/60 to-transparent"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex flex-col ${
        isCenter ? 'items-center text-center' : 'items-start text-left'
      } ${className}`}
    >
      <div className="mb-1.5 flex items-center gap-2" aria-hidden="true">
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-secondary/80" />
        <GoldSparkle className="h-2.5 w-2.5" />
        <span className="h-px w-16 bg-gradient-to-r from-secondary/80 to-transparent" />
      </div>
      <div className="inline-flex items-center gap-2">
        <span className="font-display text-3xl leading-none font-semibold italic tracking-[0.015em] text-gold-foil sm:text-[2.3rem]">
          Ceane Santiago
        </span>
        <GoldSparkle className="h-3 w-3 opacity-85" />
      </div>
      <div className="mt-2 flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="h-px w-6 bg-gradient-to-r from-secondary/80 to-secondary/20"
        />
        <span className="text-[11px] leading-none font-bold tracking-[0.28em] uppercase text-gold-soft">
          Terapeuta TRG
        </span>
        <span
          aria-hidden="true"
          className="h-px w-10 bg-gradient-to-r from-secondary/70 to-transparent"
        />
      </div>
    </div>
  );
}
