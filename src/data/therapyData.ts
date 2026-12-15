const base = import.meta.env.BASE_URL;

export const IMAGES = {
  heroBlazer: `${base}assets/aistudio/IMG-20261215-WA0011_cce5ea10.jpg`,
  emAtendimento: `${base}assets/aistudio/IMG-20261215-WA0009_033538e9.jpg`,
  retratoOficial: `${base}assets/aistudio/IMG-20261215-WA0026_6faba0e2.jpg`,
} as const;

export const TESTIMONIAL_SCREENSHOTS = [
  {
    id: 'print-1',
    src: `${base}assets/aistudio/IMG-20261215-WA0015_16d3998f.jpg`,
    alt: 'Depoimento de paciente sobre cuidar de feridas antigas e enxergar a própria evolução na terapia com Ceane Santiago',
    caption: 'Relato real via WhatsApp · Parte 1',
  },
  {
    id: 'print-2',
    src: `${base}assets/aistudio/IMG-20261215-WA0016_c897c425.jpg`,
    alt: 'Depoimento de paciente agradecendo a Ceane Santiago e destacando o reencontro consigo mesma',
    caption: 'Relato real via WhatsApp · Parte 2',
  },
  {
    id: 'print-3',
    src: `${base}assets/aistudio/IMG-20261215-WA0017_7335ade1.jpg`,
    alt: 'Depoimento de paciente sobre aprender a se priorizar e entender que dar conta de tudo não significa estar bem',
    caption: 'Relato real via WhatsApp · Parte 3',
  },
  {
    id: 'print-4',
    src: `${base}assets/aistudio/IMG-20261215-WA0018_5fb6641a.jpg`,
    alt: 'Publicação de agradecimento de paciente para @ceanesantiago_terapeut sobre autoconhecimento e leveza',
    caption: 'Depoimento público · Instagram',
  },
  {
    id: 'print-5',
    src: `${base}assets/aistudio/IMG-20261215-WA0019_5ca141f2.jpg`,
    alt: 'Mensagem de paciente relatando compreender melhor seus sentimentos durante o processo terapêutico',
    caption: 'Relato real via WhatsApp',
  },
  {
    id: 'print-6',
    src: `${base}assets/aistudio/IMG-20261215-WA0021_3ce4e745.jpg`,
    alt: 'Mensagem de paciente contando sobre fortalecimento emocional e sentir que a própria presença basta',
    caption: 'Relato real via WhatsApp',
  },
  {
    id: 'print-7',
    src: `${base}assets/aistudio/IMG-20261215-WA0022_0c5cc716.jpg`,
    alt: 'Mensagem de paciente contando que já está dormindo melhor após a sessão de terapia',
    caption: 'Relato real · Mensagem direta',
  },
  {
    id: 'print-8',
    src: `${base}assets/aistudio/IMG-20261215-WA0023_fbf08327.jpg`,
    alt: 'Mensagem de paciente agradecendo o quanto a terapia fez bem',
    caption: 'Relato real via WhatsApp',
  },
] as const;

export const CONTACT_INFO = {
  brandName: 'Ceane Santiago',
  fullTitle: 'Ceane Santiago, Terapeuta',
  tagline: 'Como Voltar a Sentir Leveza, sem precisar ser forte o tempo todo',
  whatsappDisplay: '+55 (94) 99181-0117',
  whatsappDigits: '5594991810117',
  whatsappDefaultMessage:
    'Oi, Ceane! Vim pelo site e quero saber mais sobre a terapia.',
  instagramHandle: '@ceanesantiago_terapeutatrg',
  instagramUrl: 'https://www.instagram.com/ceanesantiago_terapeutatrg',
  credentialShort: 'Terapeuta TRG · CITRG nº 20.447',
  credentialFull:
    'Terapeuta TRG com especialização em regulação emocional, registro no CITRG nº 20.447 (Conselho Internacional de Terapia de Reprocessamento Generativo).',
  regionLabel: 'Belém e região · PA',
  serviceCoverage:
    'Belém, Ananindeua, Marituba, Benevides, Santa Bárbara e Castanhal',
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || CONTACT_INFO.whatsappDefaultMessage;
  return `https://wa.me/${CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(
    message
  )}`;
}

export const HERO_HIGHLIGHTS = [
  {
    value: 100,
    suffix: '%',
    label: 'Atendimento online para Belém e região, sem trânsito',
  },
  {
    value: 50,
    suffix: ' min',
    label: 'Tempo reservado para cada sessão por vídeo',
  },
  {
    value: 24,
    suffix: 'h',
    label: 'Retorno no WhatsApp para alinhar seu horário',
  },
  {
    value: 20447,
    prefix: 'CITRG ',
    label: 'Registro profissional e sigilo ético garantido',
    rawLabel: 'CITRG nº 20.447',
  },
] as const;

export const IDENTIFICATION_ITEMS = [
  {
    id: 'cabeca-trabalhando',
    icon: 'moon',
    text: 'Você deita, mas a cabeça continua trabalhando: a lista do dia seguinte, a conversa que não foi bem, o que pode dar errado.',
  },
  {
    id: 'madrugada',
    icon: 'heart',
    text: 'Acorda de madrugada com o coração acelerado, sem saber direito por quê.',
  },
  {
    id: 'culpa-descanso',
    icon: 'clock',
    text: 'Sente culpa quando descansa, como se estivesse devendo alguma coisa.',
  },
  {
    id: 'dizer-nao',
    icon: 'message',
    text: 'Diz "sim" quando queria dizer "não", para não decepcionar ninguém.',
  },
  {
    id: 'guardar-tudo',
    icon: 'shield',
    text: 'Guarda tudo para si e segue em frente como se nada estivesse acontecendo, porque aprendeu que não pode demonstrar fraqueza.',
  },
  {
    id: 'tensao-corpo',
    icon: 'activity',
    text: 'Os ombros vivem tensos, a mandíbula travada, o estômago fecha antes de conversas difíceis.',
  },
  {
    id: 'longe-de-casa',
    icon: 'globe',
    text: 'Está longe de casa, longe da família, e sente que precisa dar conta de tudo por conta própria.',
  },
  {
    id: 'tempo-para-si',
    icon: 'compass',
    text: 'Já nem lembra a última vez que fez algo só por você, sem pressa e sem culpa.',
  },
] as const;

export const COST_ITEMS = [
  'no sono que já não descansa;',
  'na paciência curta com quem você mais ama;',
  'no corpo que começa a reclamar;',
  'na sensação de viver no automático, cumprindo tarefas, sem sentir prazer em quase nada.',
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Primeira conversa.',
    description:
      'Você me chama no WhatsApp e me conta, do seu jeito, o que está vivendo. Sem formulário, sem pressa.',
  },
  {
    number: '02',
    title: 'Mapeamento emocional.',
    description:
      'Você faz o teste de mapeamento emocional e recebe uma devolutiva com um plano de ação personalizado. É o primeiro passo para entender o que você sente.',
  },
  {
    number: '03',
    title: 'Sessões online.',
    description:
      'Encontros por vídeo, em horário combinado e compatível com o seu fuso. Cada sessão dura 50 minutos.',
  },
  {
    number: '04',
    title: 'Leveza no dia a dia.',
    description:
      'A cada encontro, você leva para a vida prática pequenas mudanças que fazem diferença: dormir melhor, dizer "não" sem culpa, descansar sem se sentir devendo.',
  },
] as const;

export const TRUST_MARKERS = [
  '100% online, sem deslocamento',
  'Atendimento para Belém, Ananindeua, Marituba e região',
  'Sigilo total, ética profissional',
  'Horários flexíveis para sua rotina',
] as const;

export const WHAT_CHANGES_ITEMS = [
  'Deitar e conseguir desligar a cabeça.',
  'Dizer "não" sem passar o dia inteiro carregando culpa.',
  'Descansar sem achar que está devendo algo a alguém.',
  'Pedir ajuda sem achar que é fraqueza.',
  'Parar de carregar culpas que não são suas.',
  'Ter paciência e presença com quem você ama, e não só o que sobra de você.',
  'Voltar a se colocar na sua própria lista de prioridades.',
] as const;

export const FEATURED_TESTIMONIAL_QUOTES = [
  '“A terapia me permitiu cuidar de feridas que, embora antigas, ainda sangravam porque nunca haviam sido verdadeiramente tratadas.”',
  '“Hoje entendo que dar conta de tudo não significa estar bem. E que ser forte também é reconhecer quando precisamos de ajuda.”',
  '“A terapia foi um divisor de águas na minha vida. Não apagou minha história, mas mudou a maneira como olho para ela.”',
] as const;

export const FOR_WHO_ITEMS = [
  'vive no modo "eu resolvo" e não lembra a última vez que alguém cuidou de você;',
  'sente que precisa ser forte o tempo todo, mesmo no seu limite;',
  'carrega tudo calado, porque aprendeu que não pode falhar nem demonstrar o que sente;',
  'mora longe da família e sente o peso de construir uma vida sem a sua rede de apoio por perto;',
  'tem dificuldade de dizer "não" e de colocar limites;',
  'se cobra perfeição em tudo: no trabalho, em casa, com os filhos, nas relações;',
  'quer entender o que sente, e não só "aguentar mais um pouco".',
] as const;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'nunca-fiz-terapia',
    question: 'Nunca fiz terapia. Como sei se é para mim?',
    answer:
      'Se você sente que está carregando mais do que consegue, já é motivo suficiente. Não existe um "nível certo" de cansaço para pedir ajuda. Na primeira conversa a gente entende o seu momento.',
  },
  {
    id: 'belem-e-regiao',
    question: 'Atende em Belém e região metropolitana?',
    answer:
      'Sim. O atendimento é 100% online para Belém, Ananindeua, Marituba, Benevides, Santa Bárbara, Castanhal e região, permitindo que você cuide de si no conforto de casa e sem perder tempo no trânsito — além de acolher também quem está em outras cidades.',
  },
  {
    id: 'por-onde-comecar',
    question: 'Não sei nem por onde começar a falar.',
    answer:
      'Tudo bem. Você não precisa chegar com nada organizado. Começamos de onde você estiver, no seu tempo.',
  },
  {
    id: 'rotina-corrida',
    question: 'Tenho uma rotina muito corrida. Vou conseguir encaixar?',
    answer:
      'As sessões são online e com horário marcado, sem deslocamento. Muita gente percebe que esse é o primeiro horário da semana só para si.',
  },
  {
    id: 'sigilo',
    question: 'Como funciona o sigilo?',
    answer:
      'Tudo o que você compartilha fica entre nós. O sigilo faz parte da ética do meu trabalho.',
  },
  {
    id: 'valores-pagamento',
    question: 'Quanto custa e como funciona o pagamento?',
    answer:
      'Me chama no WhatsApp que eu te explico as opções de sessão avulsa e pacotes.',
  },
  {
    id: 'duracao-processo',
    question: 'Quanto tempo dura o processo?',
    answer:
      'Cada pessoa tem o seu ritmo. Na primeira conversa a gente define um ponto de partida, e ao longo das sessões avaliamos o caminho.',
  },
];
