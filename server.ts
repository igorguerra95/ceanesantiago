import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';

interface Article {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  content: string;
  authors?: string;
  journal?: string;
  pdfUrl?: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

interface StoredAdmin {
  username: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

interface SessionPayload {
  sub: string;
  role: 'admin';
  exp: number;
}

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const ARTICLES_FILE = path.resolve(DATA_DIR, 'articles.json');
const ADMIN_FILE = path.resolve(DATA_DIR, 'admin.json');

// Segredo de assinatura de sessão em memória se SESSION_SECRET não estiver definido
const SESSION_SECRET =
  process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

const TOKEN_TTL_MS = 12 * 60 * 60 * 1000;

const SEED_ARTICLES: Article[] = [
  {
    id: 'trg-depressao-grave-ansiedade-ideacao-suicida-mentalis-2026',
    title:
      'Terapia de Reprocessamento Generativo no Tratamento de Depressão Grave, Ansiedade e Ideação Suicida',
    category: 'Artigos Científicos · TRG',
    readTime: '8 min · Estudo de Caso',
    authors: 'Lucimar Cruz Barbosa, Jair Soares dos Santos e Juliana Bezerra Lima-Verde',
    journal: 'Mentalis, v. 1, n. 2, p. 45–76 (2026) · DOI: 10.65484/mentalis.v1.31',
    pdfUrl: 'assets/aistudio/Documento_de_Igor_Gabriel_211df663.pdf',
    summary:
      'Estudo de caso clínico com acompanhamento pelas escalas DASS-21 e BDI-II demonstra remissão completa de sintomas graves de depressão, ansiedade, estresse e ideação suicida após 12 sessões de TRG ao longo de quatro semanas.',
    content:
      'Este estudo de caso clínico avaliou os efeitos da Terapia de Reprocessamento Generativo (TRG) em um paciente de 47 anos com histórico severo de traumas do desenvolvimento, incluindo violência física e verbal na infância e rejeição paterna. O quadro incluía dor crônica incapacitante na coluna, uso abusivo de álcool, jogos de azar, isolamento social e ideação suicida ativa.\n\nApós uma avaliação inicial de 2h30, o paciente passou por 12 sessões estruturadas de TRG distribuídas ao longo de quatro semanas, seguindo os protocolos desenvolvidos pelo Instituto Brasileiro de Formação de Terapeutas (IBFT) para o reprocessamento seguro das memórias traumáticas armazenadas no psiquismo.\n\nA evolução foi mensurada com os instrumentos padronizados DASS-21 e Inventário de Depressão de Beck (BDI-II). Antes do tratamento, os escores da DASS-21 registravam Depressão 34, Ansiedade 30 e Estresse 38 (faixa extremamente grave), enquanto o BDI-II alcançava 42 pontos. Ao término das 12 sessões, todas as subescalas da DASS-21 e o BDI-II caíram para zero.\n\nClinicamente, observou-se o desaparecimento da ideação suicida, recuperação da regulação emocional e retomada gradual dos vínculos familiares e sociais. O artigo completo está disponível para leitura em PDF no botão abaixo.',
    published: true,
    createdAt: '2026-12-15T10:00:00.000Z',
    updatedAt: '2026-12-15T10:00:00.000Z',
  },
  {
    id: 'trg-remissao-depressao-ansiedade-violencia-familiar-2025',
    title:
      'Efeitos Terapêuticos do Reprocessamento Generativo na Remissão da Depressão e da Ansiedade Oriundas de Violência Familiar',
    category: 'Artigos Científicos · TRG',
    readTime: '9 min · Estudo de Caso',
    authors:
      'Valdira Oliveira Rocha, Rubia Mara Kovel, Aline de Cássia Pereira Bueno, Jailma Soares dos Santos, Magali Vicente Nascimento, Maria de Lourdes Santos Albuquerque, Juliana Bezerra Lima-Verde e Jair Soares dos Santos',
    journal:
      'Mentalis, 2(3), p. 52–76 (2025) · CEP Plataforma Brasil Parecer nº 7.920.139',
    pdfUrl: 'assets/aistudio/Documento_de_Igor_Gabriel__1__caef6e9c.pdf',
    summary:
      'Acompanhamento em três etapas (pré-tratamento, pós-alta e follow-up de 1 ano) comprova manutenção da remissão clínica após 26 sessões online de TRG em um caso marcado por violência familiar severa.',
    content:
      'Publicado na revista científica Mentalis e aprovado pelo Comitê de Ética em Pesquisa via Plataforma Brasil (Parecer nº 7.920.139 / CAAE 76710623.4.0000.5201), este estudo acompanhou o caso de uma mulher de 50 anos com histórico de violência doméstica severa na infância, pobreza extrema e viuvez precoce.\n\nA intervenção consistiu em 26 sessões online de Terapia de Reprocessamento Generativo (TRG), com duração de 1 hora e frequência de duas vezes por semana, percorrendo os cinco protocolos sequenciais do método: Cronológico, Somático, Temático, Futuro e Potencialização.\n\nNas avaliações psicométricas realizadas antes da terapia (T1), a escala DASS-21 apontou Depressão 28, Ansiedade 30 e Estresse 26, e o BDI-II marcou 26 pontos. Após a alta (T2), os índices caíram para Depressão 0, Ansiedade 4 e Estresse 4 na DASS-21, com BDI-II igual a 2, indicando remissão clínica completa.\n\nNo seguimento realizado após um ano (T3), os ganhos permaneceram estáveis: DASS-21 em Depressão 2, Ansiedade 4 e Estresse 14 (ligado ao início de uma nova carreira como advogada) e BDI-II em 8 pontos (ausência de sintomas depressivos). A íntegra do estudo pode ser acessada em PDF.',
    published: true,
    createdAt: '2026-12-15T09:00:00.000Z',
    updatedAt: '2026-12-15T09:00:00.000Z',
  },
  {
    id: 'trg-caso-depressao-ansiedade-generalizada-revsalus-2023',
    title:
      'Aplicação da Terapia de Reprocessamento Generativo (TRG) em um Caso de Depressão e Ansiedade Generalizada',
    category: 'Artigos Científicos · TRG',
    readTime: '8 min · Relato de Caso',
    authors: 'Jair Soares dos Santos e Juliana Bezerra Lima-Verde',
    journal: 'RevSALUS, Vol. 5, Nº 3 (2023) · DOI: 10.51126/revsalus.v5i3.652',
    pdfUrl: 'assets/aistudio/Documento_de_Igor_Gabriel__2__faae639a.pdf',
    summary:
      'Relato de caso publicado na RevSALUS mostra redução de escores extremamente graves para zero na escala DASS-21 após 30 sessões semanais de TRG, com resultados preservados quase dois anos depois.',
    content:
      'Este relato de caso, publicado na revista científica RevSALUS por pesquisadores do Instituto Brasileiro de Formação de Terapeutas (IBFT), descreve o atendimento de um homem de 52 anos que havia passado por cerca de cinco anos de psicoterapia sem melhora expressiva e utilizava psicofármacos (paroxetina, citalopram e clonazepam) há quase uma década.\n\nO protocolo aplicado envolveu 30 sessões semanais de 1 hora de Terapia de Reprocessamento Generativo (TRG) ao longo de nove meses, contemplando os cinco módulos do método: Cronológico, Somático, Temático, Futuro e Potencialização.\n\nOs resultados obtidos pela escala DASS-21 mostraram passagem de níveis extremamente severos antes do início do processo (Depressão 42, Ansiedade 40 e Estresse 40) para escore zero (faixa normal) ao final do ciclo, acompanhada de melhora consistente nos indicadores qualitativos de qualidade de vida (escala de 0 a 6).\n\nO paciente apresentou remissão das crises de pânico e dos pensamentos suicidas, alcançou abstinência de álcool, passou por desmame medicamentoso gradual com acompanhamento médico em cerca de três meses e manteve os ganhos clínicos verificados quase dois anos após o término da terapia.',
    published: true,
    createdAt: '2026-12-15T08:00:00.000Z',
    updatedAt: '2026-12-15T08:00:00.000Z',
  },
  {
    id: 'quando-a-casa-silencia',
    title: 'Por que a cabeça não desliga justamente na hora de dormir',
    category: 'Rotina e Descanso',
    readTime: '4 min de leitura',
    summary:
      'Durante o dia, resolver tarefas mantém o foco ocupado. Quando o silêncio chega, tudo o que foi empurrado para depois pede espaço ao mesmo tempo.',
    content:
      'Muita gente passa o dia inteiro resolvendo demandas, respondendo mensagens e antecipando imprevistos. Enquanto existe movimento, o corpo sustenta o ritmo sem reclamar.\n\nO problema aparece quando a casa silencia e a luz se apaga. Sem novas tarefas para gerenciar, a mente começa a revisar conversas, repassar pendências e tentar prever o que pode dar errado amanhã.\n\nIsso não acontece por fraqueza nem por falta de força de vontade. Quando você aprende cedo a estar sempre em alerta para evitar problemas, descansar parece quase arriscado.\n\nAprender a desligar começa por reconhecer esse padrão com gentileza. Na terapia, construímos segurança interna suficiente para que o descanso volte a ser descanso — e não mais uma fonte de culpa.',
    published: true,
    createdAt: '2026-12-10T10:00:00.000Z',
    updatedAt: '2026-12-10T10:00:00.000Z',
  },
  {
    id: 'arte-de-dizer-nao-sem-culpa',
    title: 'Dizer "não" sem carregar culpa o resto do dia',
    category: 'Limites e Relações',
    readTime: '5 min de leitura',
    summary:
      'Para quem aprendeu que amar é estar disponível o tempo todo, colocar um limite parece egoísmo. Mas sem contorno, o cuidado vira desgaste.',
    content:
      'Existe uma diferença enorme entre cuidar das pessoas e assumir responsabilidades que não pertencem a você.\n\nQuando cada pedido vira um "sim" automático, o corpo vai acumulando um cansaço silencioso. Por fora, tudo parece resolvido; por dentro, sobra apenas irritação contida e a sensação de que ninguém percebe o seu esforço.\n\nColocar limites saudáveis não significa deixar de se importar. Significa escolher onde sua energia realmente cabe hoje.\n\nAos poucos, é possível sustentar um "não" firme e respeitoso sem precisar justificar demais e sem passar o resto da semana achando que está devendo algo a alguém.',
    published: true,
    createdAt: '2026-12-12T14:30:00.000Z',
    updatedAt: '2026-12-12T14:30:00.000Z',
  },
  {
    id: 'morar-longe-de-casa',
    title: 'Morar fora e sentir que não pode falhar nenhuma vez',
    category: 'Vida no Exterior',
    readTime: '4 min de leitura',
    summary:
      'Construir a vida longe da família traz conquistas reais, mas também um peso invisível quando falta rede de apoio nos dias difíceis.',
    content:
      'Quem mora fora do Brasil costuma ouvir que está vivendo um sonho — e muitas vezes realmente conquistou coisas importantes. Só que quase ninguém vê o outro lado dessa rotina: resolver burocracias em outro idioma, lidar com a saudade em silêncio e sentir que não existe espaço para desabar.\n\nSem a família ou antigas amizades por perto, é comum entrar no modo automático de resolver tudo por conta própria, o tempo inteiro.\n\nTer um espaço semanal em português, onde você não precisa explicar suas raízes nem provar força, devolve fôlego e pertencimento. Você não precisa esperar chegar ao limite para buscar cuidado.',
    published: true,
    createdAt: '2026-12-14T09:15:00.000Z',
    updatedAt: '2026-12-14T09:15:00.000Z',
  },
];

function safePathCheck(targetFile: string): void {
  const resolved = path.resolve(targetFile);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Caminho de arquivo inválido.');
  }
}

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readArticles(): Promise<Article[]> {
  await ensureDataDir();
  safePathCheck(ARTICLES_FILE);
  try {
    const raw = await fs.readFile(ARTICLES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    // Semeia artigos iniciais na primeira execução
  }
  await writeArticles(SEED_ARTICLES);
  return SEED_ARTICLES;
}

async function writeArticles(articles: Article[]): Promise<void> {
  await ensureDataDir();
  safePathCheck(ARTICLES_FILE);
  await fs.writeFile(ARTICLES_FILE, JSON.stringify(articles, null, 2), 'utf-8');
}

async function readStoredAdmin(): Promise<StoredAdmin | null> {
  await ensureDataDir();
  safePathCheck(ADMIN_FILE);
  try {
    const raw = await fs.readFile(ADMIN_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as StoredAdmin;
    if (parsed?.username && parsed?.salt && parsed?.passwordHash) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function getEnvAdminCredentials(): { username: string; password: string } | null {
  const envUser = process.env.CEANE_ADMIN_USER?.trim();
  const envPass = process.env.CEANE_ADMIN_PASS?.trim();
  if (envUser && envPass) {
    return { username: envUser, password: envPass };
  }
  return null;
}

function timingSafeTextEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function hashPassword(password: string, saltHex: string): string {
  return crypto.scryptSync(password, saltHex, 64).toString('hex');
}

function signSessionToken(username: string): string {
  const payload: SessionPayload = {
    sub: username,
    role: 'admin',
    exp: Date.now() + TOKEN_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${signature}`;
}

function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');

  const bufProvided = Buffer.from(providedSig);
  const bufExpected = Buffer.from(expectedSig);
  if (bufProvided.length !== bufExpected.length) return null;
  if (!crypto.timingSafeEqual(bufProvided, bufExpected)) return null;

  try {
    const decoded = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf-8')
    ) as SessionPayload;
    if (decoded.role !== 'admin' || typeof decoded.exp !== 'number') {
      return null;
    }
    if (decoded.exp < Date.now()) return null;
    return decoded;
  } catch {
    return null;
  }
}

function extractBearerToken(req: Request): string | undefined {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return undefined;
  return header.slice('Bearer '.length).trim();
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const session = verifySessionToken(extractBearerToken(req));
  if (!session) {
    res.status(401).json({ error: 'Acesso restrito. Entre com a conta da Ceane.' });
    return;
  }
  next();
}

function createSlugId(title: string): string {
  const base = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 44);
  const suffix = crypto.randomBytes(3).toString('hex');
  return `${base || 'artigo'}-${suffix}`;
}

function validateArticleBody(body: unknown): {
  valid: boolean;
  error?: string;
  data?: {
    title: string;
    category: string;
    readTime: string;
    summary: string;
    content: string;
    authors?: string;
    journal?: string;
    pdfUrl?: string;
    published: boolean;
  };
} {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Dados do artigo inválidos.' };
  }
  const input = body as Record<string, unknown>;
  const title = typeof input.title === 'string' ? input.title.trim() : '';
  const category = typeof input.category === 'string' ? input.category.trim() : '';
  const readTime = typeof input.readTime === 'string' ? input.readTime.trim() : '';
  const summary = typeof input.summary === 'string' ? input.summary.trim() : '';
  const content = typeof input.content === 'string' ? input.content.trim() : '';
  const authors = typeof input.authors === 'string' ? input.authors.trim() : undefined;
  const journal = typeof input.journal === 'string' ? input.journal.trim() : undefined;
  const rawPdfUrl = typeof input.pdfUrl === 'string' ? input.pdfUrl.trim() : undefined;
  const published = typeof input.published === 'boolean' ? input.published : true;

  if (title.length < 4 || title.length > 160) {
    return { valid: false, error: 'O título deve ter entre 4 e 160 caracteres.' };
  }
  if (category.length < 2 || category.length > 60) {
    return { valid: false, error: 'Informe uma categoria válida.' };
  }
  if (summary.length < 10 || summary.length > 420) {
    return { valid: false, error: 'O resumo deve ter entre 10 e 420 caracteres.' };
  }
  if (content.length < 20 || content.length > 15000) {
    return { valid: false, error: 'O conteúdo do artigo deve ter pelo menos 20 caracteres.' };
  }

  let pdfUrl: string | undefined;
  if (rawPdfUrl) {
    const isSafeRelative = rawPdfUrl.startsWith('assets/') || rawPdfUrl.startsWith('/assets/');
    const isSafeHttps = rawPdfUrl.startsWith('https://');
    if (!isSafeRelative && !isSafeHttps) {
      return { valid: false, error: 'URL de PDF inválida.' };
    }
    pdfUrl = rawPdfUrl;
  }

  return {
    valid: true,
    data: {
      title,
      category,
      readTime: readTime || '4 min de leitura',
      summary,
      content,
      ...(authors ? { authors } : {}),
      ...(journal ? { journal } : {}),
      ...(pdfUrl ? { pdfUrl } : {}),
      published,
    },
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  // Estado de autenticação da Ceane
  app.get('/api/auth/status', async (req, res) => {
    const envAdmin = getEnvAdminCredentials();
    const storedAdmin = envAdmin ? null : await readStoredAdmin();
    const configured = Boolean(envAdmin || storedAdmin);
    const session = verifySessionToken(extractBearerToken(req));

    res.json({
      configured,
      authenticated: Boolean(session),
      username: session?.sub ?? null,
    });
  });

  // Configuração inicial única (quando variáveis de ambiente ainda não foram definidas)
  app.post('/api/auth/setup', async (req, res) => {
    if (getEnvAdminCredentials()) {
      res.status(409).json({ error: 'O acesso administrativo já está configurado.' });
      return;
    }

    const existing = await readStoredAdmin();
    if (existing) {
      res.status(409).json({ error: 'O acesso administrativo já foi configurado.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const username = typeof body?.username === 'string' ? body.username.trim() : '';
    const password = typeof body?.password === 'string' ? body.password : '';

    if (username.length < 3 || username.length > 40) {
      res.status(400).json({ error: 'O usuário deve ter entre 3 e 40 caracteres.' });
      return;
    }
    if (password.length < 6 || password.length > 128) {
      res.status(400).json({ error: 'A senha deve ter pelo menos 6 caracteres.' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const passwordHash = hashPassword(password, salt);
    const record: StoredAdmin = {
      username,
      salt,
      passwordHash,
      createdAt: new Date().toISOString(),
    };

    try {
      await ensureDataDir();
      safePathCheck(ADMIN_FILE);
      await fs.writeFile(ADMIN_FILE, JSON.stringify(record, null, 2), {
        encoding: 'utf-8',
        flag: 'wx',
      });
    } catch {
      res.status(409).json({ error: 'O acesso administrativo já foi configurado.' });
      return;
    }

    const token = signSessionToken(username);
    res.status(201).json({ token, username });
  });

  // Login da Ceane
  app.post('/api/auth/login', async (req, res) => {
    const body = req.body as Record<string, unknown>;
    const username = typeof body?.username === 'string' ? body.username.trim() : '';
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!username || !password) {
      res.status(400).json({ error: 'Informe usuário e senha.' });
      return;
    }

    const envAdmin = getEnvAdminCredentials();
    if (envAdmin) {
      const userOk = timingSafeTextEqual(username.toLowerCase(), envAdmin.username.toLowerCase());
      const passOk = timingSafeTextEqual(password, envAdmin.password);
      if (!userOk || !passOk) {
        res.status(401).json({ error: 'Usuário ou senha inválidos.' });
        return;
      }
      const token = signSessionToken(envAdmin.username);
      res.json({ token, username: envAdmin.username });
      return;
    }

    const storedAdmin = await readStoredAdmin();
    if (!storedAdmin) {
      res.status(409).json({
        error: 'Primeiro acesso ainda não configurado.',
        needsSetup: true,
      });
      return;
    }

    const userOk = timingSafeTextEqual(
      username.toLowerCase(),
      storedAdmin.username.toLowerCase()
    );
    const derived = hashPassword(password, storedAdmin.salt);
    const passOk = timingSafeTextEqual(derived, storedAdmin.passwordHash);

    if (!userOk || !passOk) {
      res.status(401).json({ error: 'Usuário ou senha inválidos.' });
      return;
    }

    const token = signSessionToken(storedAdmin.username);
    res.json({ token, username: storedAdmin.username });
  });

  // Leitura pública de artigos (rascunhos visíveis apenas para Ceane autenticada)
  app.get('/api/articles', async (req, res) => {
    const session = verifySessionToken(extractBearerToken(req));
    const articles = await readArticles();
    const visible = session
      ? articles
      : articles.filter((article) => article.published);
    const sorted = [...visible].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
    res.json({ articles: sorted });
  });

  // Criação de artigo (somente Ceane)
  app.post('/api/articles', requireAdminAuth, async (req, res) => {
    const validation = validateArticleBody(req.body);
    if (!validation.valid || !validation.data) {
      res.status(400).json({ error: validation.error });
      return;
    }

    const now = new Date().toISOString();
    const newArticle: Article = {
      id: createSlugId(validation.data.title),
      ...validation.data,
      createdAt: now,
      updatedAt: now,
    };

    const articles = await readArticles();
    articles.unshift(newArticle);
    await writeArticles(articles);
    res.status(201).json({ article: newArticle });
  });

  // Edição de artigo (somente Ceane)
  app.put('/api/articles/:id', requireAdminAuth, async (req, res) => {
    const articleId = req.params.id;
    if (!/^[a-zA-Z0-9_-]{1,80}$/.test(articleId)) {
      res.status(400).json({ error: 'Identificador de artigo inválido.' });
      return;
    }

    const validation = validateArticleBody(req.body);
    if (!validation.valid || !validation.data) {
      res.status(400).json({ error: validation.error });
      return;
    }

    const articles = await readArticles();
    const index = articles.findIndex((item) => item.id === articleId);
    if (index === -1) {
      res.status(404).json({ error: 'Artigo não encontrado.' });
      return;
    }

    const updated: Article = {
      ...articles[index],
      ...validation.data,
      updatedAt: new Date().toISOString(),
    };
    articles[index] = updated;
    await writeArticles(articles);
    res.json({ article: updated });
  });

  // Exclusão de artigo (somente Ceane)
  app.delete('/api/articles/:id', requireAdminAuth, async (req, res) => {
    const articleId = req.params.id;
    if (!/^[a-zA-Z0-9_-]{1,80}$/.test(articleId)) {
      res.status(400).json({ error: 'Identificador de artigo inválido.' });
      return;
    }

    const articles = await readArticles();
    const filtered = articles.filter((item) => item.id !== articleId);
    if (filtered.length === articles.length) {
      res.status(404).json({ error: 'Artigo não encontrado.' });
      return;
    }

    await writeArticles(filtered);
    res.json({ deletedId: articleId });
  });

  // Vite middlewares em desenvolvimento / dist em produção
  if (process.env.NODE_ENV !== 'production') {
    app.use((_req, res, next) => {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
      next();
    });
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const distIndex = path.resolve(distDir, 'index.html');
    try {
      await fs.access(distIndex);
    } catch {
      const { build: buildVite } = await import('vite');
      await buildVite();
    }
    app.use(
      express.static(distDir, {
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html') || filePath.includes('/assets/aistudio/')) {
            res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor ativo em http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Erro ao iniciar servidor:', err);
  process.exit(1);
});
