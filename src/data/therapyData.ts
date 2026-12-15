import heroConsultorioImg from '@/src/assets/images/hero_consultorio_sereno_1797341332894.jpg';
import ceaneRetratoImg from '@/src/assets/images/ceane_santiago_retrato_1797341332513.jpg';
import areaDetalheImg from '@/src/assets/images/area_acolhimento_detalhe_1797341335779.jpg';
import espacoLuzImg from '@/src/assets/images/espaco_terapeutico_luz_1797341334816.jpg';

export const IMAGES = {
  heroConsultorio: heroConsultorioImg,
  ceaneRetrato: ceaneRetratoImg,
  areaDetalhe: areaDetalheImg,
  espacoLuz: espacoLuzImg,
} as const;

export const CONTACT_INFO = {
  brandName: 'Ceane Santiago',
  fullTitle: 'Ceane Santiago - Terapeuta',
  address: 'SEU ENDEREÇO AQUI',
  phoneDisplay: '(00) 00000-0000',
  phoneDigits: '5500000000000',
  hours: 'Não informado',
  crp: 'Psicóloga Clínica · Atendimento Presencial e Online',
} as const;

export interface StatMetric {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export const HERO_STATS: StatMetric[] = [
  {
    value: 1800,
    prefix: '+',
    label: 'Sessões clínicas conduzidas com escuta individualizada',
  },
  {
    value: 10,
    suffix: ' anos',
    label: 'Dedicação à psicologia clínica e vínculos humanos',
  },
  {
    value: 50,
    suffix: ' min',
    label: 'Tempo reservado integralmente a cada encontro',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Sigilo profissional e acolhimento ético garantido',
  },
];

export interface SpecialtyArea {
  id: string;
  number: string;
  title: string;
  modalityNote: string;
  description: string;
  outcomes: string[];
  featured?: boolean;
}

export const SPECIALTY_AREAS: SpecialtyArea[] = [
  {
    id: 'ansiedade',
    number: '01',
    title: 'Ansiedade e Regulação Emocional',
    modalityNote: 'Atendimento individual · Presencial e online',
    description:
      'Para quem convive com pensamento acelerado, tensão constante, dificuldade para descansar ou sensação de sobrecarga. Trabalhamos na compreensão dos gatilhos e na construção de respostas emocionais mais tranquilas e seguras.',
    outcomes: [
      'Redução de crises de angústia e hipervigilância',
      'Estratégias práticas para sono e foco cotidiano',
      'Retomada gradual de autonomia nas decisões',
    ],
    featured: true,
  },
  {
    id: 'depressao',
    number: '02',
    title: 'Depressão e Reconstrução de Sentido',
    modalityNote: 'Escuta sem julgamentos · Acolhimento contínuo',
    description:
      'Quando o cansaço emocional, a perda de vitalidade ou o luto tornam os dias mais pesados. O espaço terapêutico respeita o seu ritmo atual enquanto abre caminhos possíveis para o cuidado consigo.',
    outcomes: [
      'Elaboração cuidadosa de perdas e fases difíceis',
      'Reconstrução de rotina e vínculos de apoio',
      'Fortalecimento da autoestima com gentileza',
    ],
  },
  {
    id: 'casal',
    number: '03',
    title: 'Terapia de Casal e Vínculos Afetivos',
    modalityNote: 'Sessões conjuntas · Diálogo mediado',
    description:
      'Um ambiente imparcial para casais que desejam romper ciclos de desgaste, melhorar a escuta mútua, atravessar mudanças importantes ou resgatar a confiança na relação.',
    outcomes: [
      'Comunicação mais clara e menos defensiva',
      'Alinhamento de expectativas e acordos reais',
      'Cuidado com a individualidade dentro da parceria',
    ],
  },
  {
    id: 'autoconhecimento',
    number: '04',
    title: 'Autoconhecimento e Transições de Vida',
    modalityNote: 'Desenvolvimento pessoal · Limites saudáveis',
    description:
      'Acompanhamento para momentos de mudança profissional, escolhas afetivas, estabelecimento de limites e busca por uma vida mais coerente com seus valores pessoais.',
    outcomes: [
      'Clareza sobre padrões repetitivos de comportamento',
      'Posicionamento mais seguro nas relações e no trabalho',
      'Equilíbrio entre responsabilidades e bem-estar',
    ],
  },
];

export const CLINICAL_PILLARS = [
  {
    number: '01',
    title: 'Escuta sem pressa e sem rótulos',
    description:
      'Cada história é única. O consultório nasce como um território de respeito genuíno, longe de julgamentos ou fórmulas prontas.',
  },
  {
    number: '02',
    title: 'Rigor clínico e sensibilidade humana',
    description:
      'Integração entre psicologia baseada em evidências e olhar humanista, oferecendo clareza prática com profundidade emocional.',
  },
  {
    number: '03',
    title: 'Ritmo construído em conjunto',
    description:
      'O processo terapêutico acompanha a sua disponibilidade interna, estabelecendo metas realistas e sustentáveis a cada etapa.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'primeira-sessao',
    question: 'Como funciona a primeira sessão com a Ceane Santiago?',
    answer:
      'O primeiro encontro é uma conversa acolhedora e estruturada para que você possa compartilhar o que tem sentido, tirar dúvidas sobre o processo e alinhar horários. Não é necessário saber exatamente por onde começar — conduzimos esse diálogo juntas, no seu tempo.',
  },
  {
    id: 'online-presencial',
    question: 'O atendimento online tem a mesma eficácia do presencial?',
    answer:
      'Sim. A telepsicologia é regulamentada pelo Conselho Federal de Psicologia e oferece a mesma profundidade clínica, sigilo e qualidade de vínculo, com a praticidade de realizar a sessão de um ambiente reservado onde você se sinta confortável.',
  },
  {
    id: 'duracao-frequencia',
    question: 'Qual é a duração e a frequência recomendada das sessões?',
    answer:
      'Cada sessão individual dura 50 minutos. No início do acompanhamento, recomenda-se a frequência semanal para construir continuidade e consistência no cuidado emocional, podendo ser ajustada conforme a sua evolução clínica.',
  },
  {
    id: 'sigilo',
    question: 'Tudo o que eu compartilhar na terapia é sigiloso?',
    answer:
      'Integralmente. Todo o conteúdo tratado nas sessões presenciais ou online é protegido pelo sigilo ético previsto no Código de Ética Profissional do Psicólogo, garantindo confidencialidade absoluta.',
  },
  {
    id: 'casal-como-funciona',
    question: 'Na terapia de casal, os dois precisam estar na mesma sala?',
    answer:
      'No atendimento presencial, ambos participam juntos no consultório. No formato online, o casal pode se conectar do mesmo espaço ou de dispositivos diferentes, conforme a rotina de cada um.',
  },
  {
    id: 'como-agendar',
    question: 'Como realizo o agendamento ou tiro dúvidas sobre valores?',
    answer:
      'Você pode preencher o formulário de agendamento online nesta página ou clicar no botão "Entrar em contato" para falar diretamente pelo WhatsApp. Responderemos com a disponibilidade de horários e orientações para a sua primeira consulta.',
  },
];
