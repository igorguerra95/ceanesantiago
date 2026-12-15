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

  return {
    valid: true,
    data: {
      title,
      category,
      readTime: readTime || '4 min de leitura',
      summary,
      content,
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
