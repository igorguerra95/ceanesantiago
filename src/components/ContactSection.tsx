import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_INFO, SPECIALTY_AREAS } from '@/src/data/therapyData';

interface ContactSectionProps {
  preselectedArea?: string;
}

type Modality = 'Online' | 'Presencial';
type Period = 'Manhã' | 'Tarde' | 'Noite';

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

function formatBrazilianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function ContactSection({ preselectedArea }: ContactSectionProps) {
  const [selectedArea, setSelectedArea] = useState<string>(
    preselectedArea || SPECIALTY_AREAS[0].title
  );
  const [modality, setModality] = useState<Modality>('Online');
  const [period, setPeriod] = useState<Period>('Manhã');
  const [preferredDate, setPreferredDate] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (preselectedArea) {
      setSelectedArea(preselectedArea);
      setSubmitted(false);
    }
  }, [preselectedArea]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome completo para o agendamento.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Digite um telefone ou WhatsApp válido com DDD.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Informe um endereço de e-mail válido.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const buildWhatsAppHref = () => {
    const text = submitted
      ? `Olá, Ceane! Gostaria de confirmar meu pré-agendamento de psicoterapia.\n• Nome: ${name}\n• Área: ${selectedArea}\n• Modalidade: ${modality}\n• Período: ${period}${preferredDate ? `\n• Data sugerida: ${preferredDate}` : ''}`
      : `Olá, Ceane! Gostaria de agendar uma consulta de psicoterapia.`;
    return `https://wa.me/${CONTACT_INFO.phoneDigits}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      id="contato"
      className="bg-gradient-obsidian py-16 text-obsidian-foreground sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Coluna Esquerda: Convite e Informações de Contato */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-xs font-bold tracking-[0.04em] text-secondary sm:text-sm">
                04. Agendamento e Contato
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[1.06] font-medium text-obsidian-foreground sm:text-5xl">
                Dê o primeiro passo no seu ritmo
              </h2>
              <p className="mt-5 text-base leading-relaxed text-obsidian-muted">
                Escolha a modalidade e o período de sua preferência para solicitar seu
                horário. Se desejar, você também pode falar diretamente pelo WhatsApp
                para consultar disponibilidade imediata.
              </p>

              {/* Lista estruturada de informações reais */}
              <dl className="mt-10 divide-y divide-obsidian-surface border-y border-obsidian-surface">
                <div className="flex items-start gap-4 py-4">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-secondary"
                    strokeWidth={1.5}
                  />
                  <div>
                    <dt className="text-xs font-bold text-obsidian-muted">
                      Endereço do Consultório
                    </dt>
                    <dd className="mt-1 text-base text-obsidian-foreground">
                      {CONTACT_INFO.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-secondary"
                    strokeWidth={1.5}
                  />
                  <div>
                    <dt className="text-xs font-bold text-obsidian-muted">
                      Telefone e WhatsApp
                    </dt>
                    <dd className="mt-1 text-base tabular-nums text-obsidian-foreground">
                      {CONTACT_INFO.phoneDisplay}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-secondary"
                    strokeWidth={1.5}
                  />
                  <div>
                    <dt className="text-xs font-bold text-obsidian-muted">
                      Horário de Atendimento
                    </dt>
                    <dd className="mt-1 text-base text-obsidian-foreground">
                      {CONTACT_INFO.hours}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-2">
              <a
                href={buildWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] whitespace-nowrap shrink-0 items-center gap-3 rounded-sm bg-gradient-gold px-6 py-3.5 text-sm font-bold text-secondary-foreground shadow-gold-accent transition-transform duration-200 hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                <span>Entrar em contato</span>
              </a>
            </div>
          </motion.div>

          {/* Coluna Direita: Agendamento Online Interativo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-sm border border-obsidian-surface bg-obsidian-surface/85 p-6 shadow-editorial-hover sm:p-9 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex h-full flex-col justify-between space-y-6 py-4">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-secondary">
                    <CheckCircle2 className="h-7 w-7" strokeWidth={1.5} />
                    <span className="text-xs font-bold tracking-[0.04em]">
                      Solicitação Registrada
                    </span>
                  </div>
                  <h3 className="font-display text-3xl font-medium text-obsidian-foreground sm:text-4xl">
                    Obrigada pelo seu contato, {name.split(' ')[0]}.
                  </h3>
                  <p className="max-w-lg text-base leading-relaxed text-obsidian-muted">
                    Recebemos os dados da sua preferência para{' '}
                    <strong className="font-normal text-obsidian-foreground">
                      {selectedArea}
                    </strong>{' '}
                    ({modality}, período da {period.toLowerCase()}). Para agilizar a
                    confirmação do melhor horário, finalize enviando sua solicitação
                    pelo WhatsApp.
                  </p>

                  <dl className="grid grid-cols-1 gap-4 border-y border-obsidian/60 py-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-obsidian-muted">Modalidade</dt>
                      <dd className="mt-0.5 text-obsidian-foreground">{modality}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-obsidian-muted">Período</dt>
                      <dd className="mt-0.5 text-obsidian-foreground">{period}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-obsidian-muted">Telefone</dt>
                      <dd className="mt-0.5 tabular-nums text-obsidian-foreground">
                        {phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-obsidian-muted">E-mail</dt>
                      <dd className="mt-0.5 text-obsidian-foreground">{email}</dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] whitespace-nowrap shrink-0 items-center gap-2 rounded-sm bg-gradient-gold px-6 py-3 text-sm font-bold text-secondary-foreground shadow-gold-accent transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                    <span>Entrar em contato</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center rounded-sm border border-obsidian-muted/40 px-5 py-2.5 text-sm text-obsidian-foreground transition-colors hover:border-secondary hover:text-secondary"
                  >
                    Editar solicitação
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-obsidian/60 pb-4">
                  <div>
                    <h3 className="font-display text-2xl font-medium text-obsidian-foreground sm:text-3xl">
                      Agendamento Online
                    </h3>
                    <p className="mt-1 text-xs text-obsidian-muted sm:text-sm">
                      Preencha suas preferências para receber opções de horário.
                    </p>
                  </div>
                  <Calendar
                    className="h-5 w-5 text-secondary"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                {/* Área de interesse */}
                <div>
                  <label
                    htmlFor="booking-area"
                    className="block text-xs font-bold text-obsidian-muted"
                  >
                    Motivo principal do atendimento
                  </label>
                  <select
                    id="booking-area"
                    value={selectedArea}
                    onChange={(e) => setSelectedArea(e.target.value)}
                    className="mt-2 min-h-[46px] w-full rounded-sm border border-obsidian-muted/30 bg-obsidian px-3.5 py-2.5 text-sm text-obsidian-foreground transition-colors focus:border-secondary focus:outline-none"
                  >
                    {SPECIALTY_AREAS.map((area) => (
                      <option key={area.id} value={area.title}>
                        {area.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Modalidade + Período (controles segmentados funcionais) */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <span className="block text-xs font-bold text-obsidian-muted">
                      Modalidade
                    </span>
                    <div
                      role="group"
                      aria-label="Escolha a modalidade de atendimento"
                      className="mt-2 grid grid-cols-2 gap-1 rounded-sm border border-obsidian-muted/30 bg-obsidian p-1"
                    >
                      {(['Online', 'Presencial'] as Modality[]).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setModality(option)}
                          aria-pressed={modality === option}
                          className={`min-h-[40px] rounded-sm px-3 py-1.5 text-sm transition-colors ${
                            modality === option
                              ? 'bg-secondary font-bold text-secondary-foreground'
                              : 'text-obsidian-muted hover:text-obsidian-foreground'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-obsidian-muted">
                      Período preferencial
                    </span>
                    <div
                      role="group"
                      aria-label="Escolha o período preferencial"
                      className="mt-2 grid grid-cols-3 gap-1 rounded-sm border border-obsidian-muted/30 bg-obsidian p-1"
                    >
                      {(['Manhã', 'Tarde', 'Noite'] as Period[]).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setPeriod(option)}
                          aria-pressed={period === option}
                          className={`min-h-[40px] rounded-sm px-2 py-1.5 text-sm transition-colors ${
                            period === option
                              ? 'bg-secondary font-bold text-secondary-foreground'
                              : 'text-obsidian-muted hover:text-obsidian-foreground'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Nome e WhatsApp */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-bold text-obsidian-muted"
                    >
                      Seu nome *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Ex.: Mariana Ferreira"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 min-h-[46px] w-full rounded-sm border border-obsidian-muted/30 bg-obsidian px-3.5 py-2.5 text-sm text-obsidian-foreground placeholder:text-obsidian-muted/60 focus:border-secondary focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-secondary">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-bold text-obsidian-muted"
                    >
                      WhatsApp / Telefone *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(formatBrazilianPhone(e.target.value));
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="(00) 00000-0000"
                      aria-invalid={Boolean(errors.phone)}
                      className="mt-2 min-h-[46px] w-full rounded-sm border border-obsidian-muted/30 bg-obsidian px-3.5 py-2.5 text-sm tabular-nums text-obsidian-foreground placeholder:text-obsidian-muted/60 focus:border-secondary focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-secondary">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* E-mail e Data sugerida */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-bold text-obsidian-muted"
                    >
                      E-mail *
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="voce@exemplo.com.br"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-2 min-h-[46px] w-full rounded-sm border border-obsidian-muted/30 bg-obsidian px-3.5 py-2.5 text-sm text-obsidian-foreground placeholder:text-obsidian-muted/60 focus:border-secondary focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-secondary">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-bold text-obsidian-muted"
                    >
                      Data sugerida (opcional)
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-2 min-h-[46px] w-full rounded-sm border border-obsidian-muted/30 bg-obsidian px-3.5 py-2.5 text-sm tabular-nums text-obsidian-foreground focus:border-secondary focus:outline-none"
                    />
                  </div>
                </div>

                {/* Mensagem opcional */}
                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-bold text-obsidian-muted"
                  >
                    Breve observação (opcional e confidencial)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Compartilhe brevemente o que gostaria de cuidar neste momento."
                    className="mt-2 w-full rounded-sm border border-obsidian-muted/30 bg-obsidian px-3.5 py-2.5 text-sm text-obsidian-foreground placeholder:text-obsidian-muted/60 focus:border-secondary focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-obsidian-muted">
                    Suas informações são tratadas com sigilo ético profissional.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-sm bg-gradient-gold px-7 py-3 text-sm font-bold text-secondary-foreground shadow-gold-accent transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <Send className="h-4 w-4" strokeWidth={1.75} />
                    <span>Entrar em contato</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
