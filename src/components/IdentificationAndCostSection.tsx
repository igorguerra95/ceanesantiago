import React from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  Clock,
  Compass,
  Globe,
  HeartPulse,
  MessageSquareOff,
  Moon,
  Shield,
} from 'lucide-react';
import {
  COST_ITEMS,
  IDENTIFICATION_ITEMS,
  IMAGES,
} from '@/src/data/therapyData';
import { EditorialImage } from '@/src/components/ui/Primitives';

function renderSoftIcon(iconName: string) {
  const props = { className: 'h-5 w-5 text-secondary shrink-0', strokeWidth: 1.5 };
  switch (iconName) {
    case 'moon':
      return <Moon {...props} />;
    case 'heart':
      return <HeartPulse {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'message':
      return <MessageSquareOff {...props} />;
    case 'shield':
      return <Shield {...props} />;
    case 'activity':
      return <Activity {...props} />;
    case 'globe':
      return <Globe {...props} />;
    default:
      return <Compass {...props} />;
  }
}

export function IdentificationAndCostSection() {
  return (
    <>
      {/* 2. Identificação: "Talvez você se reconheça aqui" */}
      <section
        id="identificacao"
        className="border-b border-border py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.04em] text-gold-text sm:text-sm">
                01. Talvez você se reconheça aqui
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[1.06] font-medium text-foreground sm:text-5xl lg:text-[3.4rem]">
                Talvez ninguém perceba. Mas você sente.
              </h2>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Você sorri nas reuniões, responde mensagem na hora e lembra do
                aniversário de todo mundo. Resolve antes que alguém precise pedir.
                Para quem olha de fora, está tudo sob controle.
              </p>
              <p className="font-display text-2xl italic text-foreground">
                Mas, quando a casa silencia, é outra história.
              </p>
            </div>
          </motion.div>

          {/* Grade de 8 sinais cotidianos com ícones suaves */}
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-16 lg:gap-5">
            {IDENTIFICATION_ITEMS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 4) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-start gap-4 rounded-sm border border-border bg-surface-elevated p-6 shadow-editorial transition-all duration-200 hover:-translate-y-0.5 hover:border-secondary/50 hover:shadow-editorial-hover"
              >
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-secondary/30 bg-surface">
                  {renderSoftIcon(item.icon)}
                </div>
                <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Frase de fechamento em destaque */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 border-y border-secondary/40 py-8 text-center"
          >
            <p className="mx-auto max-w-3xl font-display text-2xl leading-snug font-medium text-foreground sm:text-3xl">
              Se você se viu em pelo menos uma dessas frases, saiba: você não está
              exagerando.{' '}
              <span className="text-gold-text">
                E não precisa continuar carregando isso sem ajuda.
              </span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. O custo de continuar assim */}
      <section
        id="custo"
        className="grain-surface border-b border-border py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 lg:col-span-6"
            >
              <p className="text-xs font-bold tracking-[0.04em] text-gold-text sm:text-sm">
                02. O custo de continuar assim
              </p>
              <h2 className="font-display text-4xl leading-[1.06] font-medium text-foreground sm:text-5xl">
                Você aguenta. Mas a que custo?
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Você sempre deu um jeito. Por isso fica tão fácil adiar: &ldquo;quando
                as coisas acalmarem&rdquo;, &ldquo;depois das festas&rdquo;, &ldquo;ano
                que vem eu cuido de mim&rdquo;.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Só que as coisas não acalmam sozinhas. E, enquanto isso, o preço vai
                chegando aos poucos:
              </p>

              <ul className="space-y-3 border-t border-border pt-6">
                {COST_ITEMS.map((cost, idx) => (
                  <li
                    key={cost}
                    className="flex items-baseline gap-4 text-base text-foreground/95 sm:text-lg"
                  >
                    <span className="font-display text-xl font-semibold tabular-nums text-gold-text">
                      0{idx + 1}.
                    </span>
                    <span>{cost}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-sm border border-secondary/40 bg-surface-elevated p-6 shadow-editorial">
                <p className="font-display text-2xl font-medium italic text-gold-text sm:text-3xl">
                  Dar conta de tudo não é o mesmo que estar bem.
                </p>
              </div>
            </motion.div>

            {/* Foto real de atendimento acolhedor */}
            <motion.figure
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-sm border border-secondary/30 bg-surface shadow-editorial">
                <EditorialImage
                  src={IMAGES.emAtendimento}
                  alt="Ceane Santiago em sessão de escuta acolhedora, anotando com atenção e sorriso sereno"
                  fallbackTitle="Escuta acolhedora"
                  aspectClassName="aspect-[3/2]"
                  imgClassName="object-[50%_20%]"
                  className="border-0"
                />
              </div>
              <figcaption className="mt-3 text-xs font-display italic text-muted-foreground sm:text-sm">
                Um espaço onde você não precisa sustentar nenhuma armadura
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </section>

      {/* 4. A virada: não é falta de força */}
      <section
        id="virada"
        className="border-b border-border bg-gradient-obsidian py-16 text-obsidian-foreground sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <p className="text-xs font-bold tracking-[0.04em] text-gold-soft sm:text-sm">
              03. A virada: não é falta de força
            </p>
            <h2 className="font-display text-4xl leading-[1.06] font-medium text-obsidian-foreground sm:text-5xl lg:text-[3.5rem]">
              O que ninguém te contou
            </h2>

            <div className="mx-auto max-w-2xl space-y-5 pt-2 text-base leading-[1.85] text-obsidian-muted sm:text-lg">
              <p>
                Talvez você tenha aprendido cedo que precisava ser forte. Que não
                podia dar trabalho. Que errar tinha consequência. Que descansar era
                coisa de quem podia se dar ao luxo.
              </p>
              <p>
                E você aprendeu tão bem que virou automático: estar sempre em alerta,
                sempre disponível, sempre um passo à frente do que pode dar errado.
              </p>
              <p className="text-obsidian-foreground">
                Isso não é um defeito seu, nem &ldquo;jeito de ser&rdquo;. É um padrão
                que um dia te protegeu e hoje está te custando caro.
              </p>
            </div>

            <div className="mx-auto mt-8 max-w-3xl border-y border-secondary/45 py-7">
              <p className="font-display text-2xl leading-snug font-medium italic text-gold-soft sm:text-3xl">
                E padrões podem ser compreendidos e transformados. Leveza se aprende.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
