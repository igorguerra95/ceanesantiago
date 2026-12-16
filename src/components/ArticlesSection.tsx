import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Lock,
  LogOut,
  MessageCircle,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { getWhatsAppUrl } from '@/src/data/therapyData';

export interface Article {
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

function resolveAssetUrl(url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  const base = import.meta.env.BASE_URL || './';
  return `${base}${url.replace(/^\//, '')}`;
}

interface AuthStatusResponse {
  configured: boolean;
  authenticated: boolean;
  username: string | null;
}

function formatArticleDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export function ArticlesSection() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  // Autenticação exclusiva da Ceane (token mantido apenas em memória React)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [adminUsername, setAdminUsername] = useState<string | null>(null);
  const [authConfigured, setAuthConfigured] = useState<boolean>(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Estado do formulário de login / primeiro acesso
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Leitura de artigo
  const [readingArticle, setReadingArticle] = useState<Article | null>(null);

  // Editor de artigo
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('Rotina e Descanso');
  const [formReadTime, setFormReadTime] = useState('4 min de leitura');
  const [formSummary, setFormSummary] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formPublished, setFormPublished] = useState(true);
  const [editorBusy, setEditorBusy] = useState(false);
  const [editorError, setEditorError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [portalReady, setPortalReady] = useState(false);

  useEffect(() => {
    setPortalReady(true);
  }, []);

  const fetchAuthStatus = useCallback(async (token: string | null) => {
    try {
      const res = await fetch('/api/auth/status', {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) return;
      const data = (await res.json()) as AuthStatusResponse;
      setAuthConfigured(data.configured);
      if (data.authenticated && data.username) {
        setAdminUsername(data.username);
      } else if (token) {
        setAuthToken(null);
        setAdminUsername(null);
      }
    } catch {
      // Silencioso se offline
    }
  }, []);

  const fetchArticles = useCallback(async (token: string | null) => {
    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetch('/api/articles', {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) {
        throw new Error('Não foi possível carregar os artigos no momento.');
      }
      const data = (await res.json()) as { articles: Article[] };
      setArticles(data.articles || []);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Erro ao carregar os artigos publicados.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAuthStatus(authToken);
    fetchArticles(authToken);
  }, [authToken, fetchArticles, fetchAuthStatus]);

  // Fechar modais com Escape
  useEffect(() => {
    if (!readingArticle && !authModalOpen && !editorOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setReadingArticle(null);
        setAuthModalOpen(false);
        setEditorOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [readingArticle, authModalOpen, editorOpen]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ['Todos', ...unique];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'Todos') return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  const showTempFeedback = (msg: string) => {
    setFeedbackMessage(msg);
    window.setTimeout(() => {
      setFeedbackMessage((current) => (current === msg ? null : current));
    }, 4000);
  };

  const openAuthDialog = async () => {
    setAuthError(null);
    setLoginPass('');
    await fetchAuthStatus(authToken);
    setAuthModalOpen(true);
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!loginUser.trim() || !loginPass) {
      setAuthError('Preencha usuário e senha para continuar.');
      return;
    }

    setAuthBusy(true);
    const endpoint = authConfigured ? '/api/auth/login' : '/api/auth/setup';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUser.trim(),
          password: loginPass,
        }),
      });
      const data = (await res.json()) as {
        token?: string;
        username?: string;
        error?: string;
        needsSetup?: boolean;
      };

      if (!res.ok) {
        if (data.needsSetup) {
          setAuthConfigured(false);
        }
        setAuthError(data.error || 'Não foi possível validar o acesso.');
        return;
      }

      if (data.token) {
        setAuthToken(data.token);
        setAdminUsername(data.username || loginUser.trim());
        setAuthConfigured(true);
        setAuthModalOpen(false);
        setLoginPass('');
        showTempFeedback(
          authConfigured
            ? 'Acesso da Ceane liberado para edição.'
            : 'Acesso configurado e liberado para edição.'
        );
      }
    } catch {
      setAuthError('Falha de conexão ao validar os dados.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = () => {
    setAuthToken(null);
    setAdminUsername(null);
    setEditorOpen(false);
    setConfirmDeleteId(null);
    showTempFeedback('Sessão de edição encerrada.');
  };

  const openNewArticleEditor = () => {
    setEditingArticleId(null);
    setFormTitle('');
    setFormCategory('Rotina e Descanso');
    setFormReadTime('4 min de leitura');
    setFormSummary('');
    setFormContent('');
    setFormPublished(true);
    setEditorError(null);
    setEditorOpen(true);
  };

  const openEditArticleEditor = (article: Article) => {
    setEditingArticleId(article.id);
    setFormTitle(article.title);
    setFormCategory(article.category);
    setFormReadTime(article.readTime);
    setFormSummary(article.summary);
    setFormContent(article.content);
    setFormPublished(article.published);
    setEditorError(null);
    setEditorOpen(true);
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    setEditorError(null);
    setEditorBusy(true);

    const isEditing = Boolean(editingArticleId);
    const url = isEditing ? `/api/articles/${editingArticleId}` : '/api/articles';
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          title: formTitle,
          category: formCategory,
          readTime: formReadTime,
          summary: formSummary,
          content: formContent,
          published: formPublished,
        }),
      });
      const data = (await res.json()) as { article?: Article; error?: string };

      if (res.status === 401) {
        setAuthToken(null);
        setAdminUsername(null);
        setEditorOpen(false);
        setAuthModalOpen(true);
        setAuthError('Sua sessão expirou. Entre novamente.');
        return;
      }

      if (!res.ok) {
        setEditorError(data.error || 'Verifique os campos preenchidos.');
        return;
      }

      setEditorOpen(false);
      await fetchArticles(authToken);
      showTempFeedback(
        isEditing ? 'Artigo atualizado com sucesso.' : 'Novo artigo publicado.'
      );
    } catch {
      setEditorError('Não foi possível salvar o artigo agora.');
    } finally {
      setEditorBusy(false);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    if (!authToken) return;
    try {
      const res = await fetch(`/api/articles/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });
      if (res.status === 401) {
        setAuthToken(null);
        setAdminUsername(null);
        setAuthModalOpen(true);
        return;
      }
      if (!res.ok) return;

      setConfirmDeleteId(null);
      if (readingArticle?.id === id) {
        setReadingArticle(null);
      }
      await fetchArticles(authToken);
      showTempFeedback('Artigo removido.');
    } catch {
      setLoadError('Não foi possível remover o artigo.');
    }
  };

  const isCeaneAuthenticated = Boolean(authToken && adminUsername);

  return (
    <section
      id="artigos"
      className="grain-surface border-b border-border py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Cabeçalho editorial da seção */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.04em] text-gold-text sm:text-sm">
              10. Artigos e Reflexões
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] font-medium text-foreground sm:text-5xl lg:text-[3.4rem]">
              Leituras para respirar com mais calma
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
            <p className="text-base leading-relaxed text-muted-foreground lg:text-right">
              Estudos científicos publicados sobre a Terapia de Reprocessamento
              Generativo (TRG) e textos de Ceane Santiago sobre descanso, limites
              e cuidado emocional.
            </p>

            {isCeaneAuthenticated ? (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openNewArticleEditor}
                  className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center gap-2 rounded-sm bg-gradient-gold px-5 py-2.5 text-sm font-bold text-secondary-foreground shadow-gold-accent transition-all hover:brightness-105"
                >
                  <Plus className="h-4 w-4" strokeWidth={1.75} />
                  <span>Novo artigo</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center gap-2 rounded-sm border border-border px-4 py-2.5 text-xs text-muted-foreground transition-colors hover:border-secondary hover:text-foreground"
                >
                  <LogOut className="h-4 w-4" strokeWidth={1.5} />
                  <span>Sair ({adminUsername})</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={openAuthDialog}
                className="inline-flex min-h-[42px] whitespace-nowrap shrink-0 items-center gap-2 rounded-sm border border-border bg-surface-elevated px-4 py-2 text-xs font-normal text-muted-foreground transition-colors hover:border-secondary hover:text-gold-text"
              >
                <Lock className="h-3.5 w-3.5 text-secondary" strokeWidth={1.5} />
                <span>Área da Ceane (Editar artigos)</span>
              </button>
            )}
          </div>
        </motion.div>

        {/* Feedback de ação */}
        <AnimatePresence>
          {feedbackMessage && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-6 flex items-center gap-2 rounded-sm border border-secondary/50 bg-surface-elevated px-4 py-3 text-sm text-foreground"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary" />
              <span>{feedbackMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filtros por categoria (botões funcionais) */}
        {!loading && articles.length > 0 && (
          <div
            role="tablist"
            aria-label="Filtrar artigos por tema"
            className="mt-10 flex flex-wrap items-center gap-2 border-b border-border pb-5"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-sm px-4 py-2 text-xs font-normal transition-colors sm:text-sm ${
                    active
                      ? 'bg-secondary font-bold text-secondary-foreground'
                      : 'border border-border bg-surface text-muted-foreground hover:border-secondary/60 hover:text-foreground'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Estados de carregamento / erro / vazio / grade de artigos */}
        {loading ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-64 animate-pulse rounded-sm border border-border bg-surface-elevated p-6"
              />
            ))}
          </div>
        ) : loadError ? (
          <div className="mt-10 flex items-center gap-3 rounded-sm border border-border bg-surface-elevated p-6 text-sm text-muted-foreground">
            <AlertCircle className="h-5 w-5 shrink-0 text-secondary" />
            <span>{loadError}</span>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="mt-10 rounded-sm border border-border bg-surface-elevated p-10 text-center">
            <BookOpen className="mx-auto h-7 w-7 text-secondary" strokeWidth={1.5} />
            <p className="mt-4 font-display text-2xl text-foreground">
              Nenhum artigo encontrado nesta categoria ainda.
            </p>
            {isCeaneAuthenticated && (
              <button
                type="button"
                onClick={openNewArticleEditor}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-gradient-gold px-5 py-2.5 text-sm font-bold text-secondary-foreground"
              >
                <Plus className="h-4 w-4" />
                <span>Escrever primeiro artigo</span>
              </button>
            )}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {filteredArticles.map((article, idx) => {
              const isLead = idx === 0 && filteredArticles.length >= 2;
              return (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(idx, 3) * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`flex flex-col justify-between rounded-sm border p-7 shadow-editorial transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial-hover sm:p-8 ${
                    isLead
                      ? 'border-secondary/40 bg-gradient-obsidian lg:col-span-12'
                      : 'border-border bg-surface-elevated lg:col-span-6'
                  }`}
                >
                  <div>
                    {/* Metadados sem cápsulas (Zero-Pill) */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div
                        className={`flex flex-wrap items-center gap-2 text-xs ${
                          isLead ? 'text-obsidian-muted' : 'text-muted-foreground'
                        }`}
                      >
                        <span
                          className={`font-bold ${
                            isLead ? 'text-gold-soft' : 'text-gold-text'
                          }`}
                        >
                          {article.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={article.createdAt}>
                          {formatArticleDate(article.createdAt)}
                        </time>
                        {!article.published && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span
                              className={`font-bold ${
                                isLead ? 'text-gold-soft' : 'text-gold-text'
                              }`}
                            >
                              Rascunho privado
                            </span>
                          </>
                        )}
                      </div>

                      {isCeaneAuthenticated && (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditArticleEditor(article)}
                            aria-label={`Editar artigo ${article.title}`}
                            className={`inline-flex h-9 items-center gap-1.5 rounded-sm border px-3 text-xs transition-colors ${
                              isLead
                                ? 'border-secondary/35 text-obsidian-foreground hover:border-secondary hover:text-gold-soft'
                                : 'border-border text-foreground hover:border-secondary hover:text-gold-text'
                            }`}
                          >
                            <Pencil className="h-3.5 w-3.5" strokeWidth={1.5} />
                            <span>Editar</span>
                          </button>

                          {confirmDeleteId === article.id ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleDeleteArticle(article.id)}
                                className="inline-flex h-9 items-center rounded-sm bg-red-700 px-3 text-xs font-bold text-white transition-colors hover:bg-red-600"
                              >
                                Confirmar
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className={`inline-flex h-9 items-center rounded-sm border px-2.5 text-xs ${
                                  isLead
                                    ? 'border-secondary/35 text-obsidian-muted'
                                    : 'border-border text-muted-foreground'
                                }`}
                              >
                                Cancelar
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(article.id)}
                              aria-label={`Excluir artigo ${article.title}`}
                              className={`inline-flex h-9 items-center gap-1.5 rounded-sm border px-3 text-xs transition-colors ${
                                isLead
                                  ? 'border-secondary/35 text-obsidian-muted hover:border-red-300 hover:text-red-200'
                                  : 'border-border text-muted-foreground hover:border-error hover:text-error'
                              }`}
                            >
                              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                              <span>Excluir</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    <h3
                      className={`mt-4 font-display leading-tight font-medium ${
                        isLead
                          ? 'text-3xl text-obsidian-foreground sm:text-4xl'
                          : 'text-2xl text-foreground sm:text-3xl'
                      }`}
                    >
                      {article.title}
                    </h3>

                    {article.journal && (
                      <p
                        className={`mt-2 text-xs font-medium ${
                          isLead ? 'text-gold-soft/90' : 'text-gold-text'
                        }`}
                      >
                        {article.journal}
                      </p>
                    )}

                    <p
                      className={`mt-4 max-w-3xl text-sm leading-relaxed sm:text-base ${
                        isLead ? 'text-obsidian-muted' : 'text-muted-foreground'
                      }`}
                    >
                      {article.summary}
                    </p>
                  </div>

                  <div
                    className={`mt-7 flex flex-wrap items-center justify-between gap-4 border-t pt-5 ${
                      isLead ? 'border-secondary/25' : 'border-border'
                    }`}
                  >
                    <span
                      className={`max-w-md font-display text-sm italic ${
                        isLead ? 'text-obsidian-muted' : 'text-muted-foreground'
                      }`}
                    >
                      {article.authors ? (
                        article.authors
                      ) : (
                        <span className="inline-flex flex-col leading-tight not-italic">
                          <span className="font-display text-base font-semibold italic text-gold-text">
                            Ceane Santiago
                          </span>
                          <span className="mt-0.5 text-[10px] font-bold tracking-[0.2em] uppercase text-white">
                            Terapeuta TRG
                          </span>
                        </span>
                      )}
                    </span>

                    <div className="flex flex-wrap items-center gap-4">
                      {article.pdfUrl && (
                        <a
                          href={resolveAssetUrl(article.pdfUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex min-h-[42px] whitespace-nowrap shrink-0 items-center gap-1.5 text-xs font-bold transition-colors ${
                            isLead
                              ? 'text-obsidian-muted hover:text-gold-soft'
                              : 'text-muted-foreground hover:text-gold-text'
                          }`}
                        >
                          <FileText className="h-4 w-4" strokeWidth={1.75} />
                          <span>PDF original</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setReadingArticle(article)}
                        className={`inline-flex min-h-[42px] whitespace-nowrap shrink-0 items-center gap-2 text-sm font-bold transition-colors ${
                          isLead
                            ? 'text-gold-soft hover:text-obsidian-foreground'
                            : 'text-gold-text hover:text-primary'
                        }`}
                      >
                        <span>
                          {article.pdfUrl
                            ? 'Ler resumo do estudo'
                            : 'Ler artigo completo'}
                        </span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal de Leitura Completa do Artigo */}
      {portalReady &&
        createPortal(
          <AnimatePresence>
            {readingArticle && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                role="dialog"
                aria-modal="true"
                aria-label={readingArticle.title}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setReadingArticle(null)}
                  className="fixed inset-0 bg-obsidian/85 backdrop-blur-sm"
                />
                <motion.article
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.25 }}
                  className="relative z-10 flex max-h-[88dvh] w-full max-w-2xl flex-col rounded-sm border border-secondary/40 bg-background shadow-editorial-hover"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5 sm:px-8">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-bold text-gold-text">
                        {readingArticle.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{readingArticle.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={readingArticle.createdAt}>
                        {formatArticleDate(readingArticle.createdAt)}
                      </time>
                    </div>
                    <button
                      type="button"
                      onClick={() => setReadingArticle(null)}
                      aria-label="Fechar leitura do artigo"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border text-foreground hover:border-secondary"
                    >
                      <X className="h-5 w-5" strokeWidth={1.5} />
                    </button>
                  </div>

                  <div className="overflow-y-auto px-6 py-7 sm:px-8">
                    <h2 className="font-display text-3xl leading-tight font-medium text-foreground sm:text-4xl">
                      {readingArticle.title}
                    </h2>

                    {(readingArticle.authors || readingArticle.journal) && (
                      <div className="mt-3 space-y-1 text-xs leading-relaxed text-muted-foreground">
                        {readingArticle.journal && (
                          <p className="font-bold text-gold-text">
                            {readingArticle.journal}
                          </p>
                        )}
                        {readingArticle.authors && (
                          <p>Autores: {readingArticle.authors}</p>
                        )}
                      </div>
                    )}

                    <p className="mt-4 border-b border-border pb-6 text-base leading-relaxed text-muted-foreground">
                      {readingArticle.summary}
                    </p>

                    <div className="mt-6 space-y-5 text-base leading-[1.85] text-foreground/95">
                      {readingArticle.content
                        .split(/\n\s*\n/)
                        .filter(Boolean)
                        .map((paragraph, i) => (
                          <p key={i}>{paragraph}</p>
                        ))}
                    </div>

                    {readingArticle.pdfUrl && (
                      <div className="mt-7 rounded-sm border border-secondary/35 bg-surface-elevated p-4 sm:flex sm:items-center sm:justify-between sm:gap-4">
                        <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                          Consulte o estudo científico completo publicado no periódico original.
                        </p>
                        <a
                          href={resolveAssetUrl(readingArticle.pdfUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center gap-2 rounded-sm border border-secondary bg-surface px-4 py-2 text-xs font-bold text-gold-text transition-colors hover:bg-secondary hover:text-secondary-foreground sm:mt-0"
                        >
                          <FileText className="h-4 w-4" strokeWidth={1.75} />
                          <span>Abrir artigo completo em PDF</span>
                          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                        </a>
                      </div>
                    )}

                    <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                      <div>
                        <p className="font-display text-2xl font-semibold italic text-gold-text">
                          Ceane Santiago
                        </p>
                        <p className="mt-0.5 text-[10px] font-bold tracking-[0.22em] uppercase text-white">
                          Terapeuta TRG
                        </p>
                        <p className="mt-1.5 text-xs text-muted-foreground">
                          {readingArticle.pdfUrl
                            ? 'Quer entender como a Terapia TRG pode ajudar você hoje?'
                            : 'Se este texto conversou com o que você vive hoje, vamos conversar.'}
                        </p>
                      </div>
                      <a
                        href={getWhatsAppUrl(
                          `Oi, Ceane! Li o artigo "${readingArticle.title}" no seu site e gostaria de conversar.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center gap-2 rounded-sm bg-gradient-gold px-5 py-2.5 text-sm font-bold text-secondary-foreground shadow-gold-accent"
                      >
                        <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                        <span>Conversar com a Ceane</span>
                      </a>
                    </div>
                  </div>
                </motion.article>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* Modal de Login / Configuração Inicial da Ceane */}
      {portalReady &&
        createPortal(
          <AnimatePresence>
            {authModalOpen && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                role="dialog"
                aria-modal="true"
                aria-label="Acesso exclusivo da Ceane Santiago"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setAuthModalOpen(false)}
                  className="fixed inset-0 bg-obsidian/85 backdrop-blur-sm"
                />
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.22 }}
                  className="relative z-10 w-full max-w-md rounded-sm border border-secondary/40 bg-background p-6 shadow-editorial-hover sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                    <div>
                      <p className="text-xs font-bold text-gold-text">
                        {authConfigured
                          ? 'Acesso exclusivo'
                          : 'Primeiro acesso administrativo'}
                      </p>
                      <h3 className="mt-1 font-display text-3xl font-medium text-foreground">
                        {authConfigured
                          ? 'Entrar como Ceane'
                          : 'Definir acesso da Ceane'}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAuthModalOpen(false)}
                      aria-label="Fechar janela de acesso"
                      className="flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground hover:border-secondary"
                    >
                      <X className="h-5 w-5" strokeWidth={1.5} />
                    </button>
                  </div>

                  {!authConfigured && (
                    <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                      Como este é o primeiro acesso neste ambiente, cadastre agora o
                      usuário e a senha da Ceane para liberar a criação e edição dos
                      artigos.
                    </p>
                  )}

                  <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="ceane-user"
                        className="block text-xs font-bold text-muted-foreground"
                      >
                        Usuário
                      </label>
                      <input
                        id="ceane-user"
                        type="text"
                        autoComplete="username"
                        value={loginUser}
                        onChange={(e) => setLoginUser(e.target.value)}
                        placeholder="Digite seu usuário"
                        className="mt-1.5 min-h-[44px] w-full rounded-sm border border-border bg-surface px-3.5 py-2 text-sm text-foreground focus:border-secondary focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ceane-pass"
                        className="block text-xs font-bold text-muted-foreground"
                      >
                        Senha
                      </label>
                      <div className="relative mt-1.5">
                        <input
                          id="ceane-pass"
                          type={showPass ? 'text' : 'password'}
                          autoComplete={
                            authConfigured ? 'current-password' : 'new-password'
                          }
                          value={loginPass}
                          onChange={(e) => setLoginPass(e.target.value)}
                          placeholder="Digite sua senha"
                          className="min-h-[44px] w-full rounded-sm border border-border bg-surface py-2 pr-11 pl-3.5 text-sm text-foreground focus:border-secondary focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPass((v) => !v)}
                          aria-label={showPass ? 'Ocultar senha' : 'Mostrar senha'}
                          className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-muted-foreground hover:text-foreground"
                        >
                          {showPass ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {authError && (
                      <div className="flex items-center gap-2 rounded-sm border border-error/50 bg-surface px-3 py-2.5 text-xs text-error">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{authError}</span>
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={authBusy}
                        className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-gradient-gold px-6 py-3 text-sm font-bold text-secondary-foreground shadow-gold-accent transition-all hover:brightness-105 disabled:opacity-60"
                      >
                        <Lock className="h-4 w-4" />
                        <span>
                          {authBusy
                            ? 'Validando...'
                            : authConfigured
                              ? 'Entrar para editar'
                              : 'Salvar acesso e entrar'}
                        </span>
                      </button>
                    </div>
                  </form>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* Modal Editor de Artigo (somente Ceane autenticada) */}
      {portalReady &&
        createPortal(
          <AnimatePresence>
            {editorOpen && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                role="dialog"
                aria-modal="true"
                aria-label={editingArticleId ? 'Editar artigo' : 'Novo artigo'}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setEditorOpen(false)}
                  className="fixed inset-0 bg-obsidian/85 backdrop-blur-sm"
                />
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.22 }}
                  className="relative z-10 flex max-h-[90dvh] w-full max-w-2xl flex-col rounded-sm border border-secondary/40 bg-background shadow-editorial-hover"
                >
                  <div className="flex items-center justify-between border-b border-border px-6 py-4">
                    <h3 className="font-display text-2xl font-medium text-foreground sm:text-3xl">
                      {editingArticleId ? 'Editar artigo' : 'Escrever novo artigo'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setEditorOpen(false)}
                      aria-label="Fechar editor"
                      className="flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground hover:border-secondary"
                    >
                      <X className="h-5 w-5" strokeWidth={1.5} />
                    </button>
                  </div>

                  <form
                    onSubmit={handleSaveArticle}
                    className="space-y-4 overflow-y-auto px-6 py-6"
                  >
                    <div>
                      <label
                        htmlFor="article-title"
                        className="block text-xs font-bold text-muted-foreground"
                      >
                        Título do artigo *
                      </label>
                      <input
                        id="article-title"
                        type="text"
                        required
                        value={formTitle}
                        onChange={(e) => setFormTitle(e.target.value)}
                        placeholder="Ex.: Como descansar sem sentir culpa"
                        className="mt-1.5 min-h-[44px] w-full rounded-sm border border-border bg-surface px-3.5 py-2 text-sm text-foreground focus:border-secondary focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="article-category"
                          className="block text-xs font-bold text-muted-foreground"
                        >
                          Categoria *
                        </label>
                        <input
                          id="article-category"
                          type="text"
                          required
                          value={formCategory}
                          onChange={(e) => setFormCategory(e.target.value)}
                          placeholder="Ex.: Rotina e Descanso"
                          className="mt-1.5 min-h-[44px] w-full rounded-sm border border-border bg-surface px-3.5 py-2 text-sm text-foreground focus:border-secondary focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="article-readtime"
                          className="block text-xs font-bold text-muted-foreground"
                        >
                          Tempo de leitura
                        </label>
                        <input
                          id="article-readtime"
                          type="text"
                          value={formReadTime}
                          onChange={(e) => setFormReadTime(e.target.value)}
                          placeholder="Ex.: 4 min de leitura"
                          className="mt-1.5 min-h-[44px] w-full rounded-sm border border-border bg-surface px-3.5 py-2 text-sm text-foreground focus:border-secondary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="article-summary"
                        className="block text-xs font-bold text-muted-foreground"
                      >
                        Resumo breve (aparece no card) *
                      </label>
                      <textarea
                        id="article-summary"
                        rows={2}
                        required
                        value={formSummary}
                        onChange={(e) => setFormSummary(e.target.value)}
                        placeholder="Uma síntese acolhedora do tema do artigo."
                        className="mt-1.5 w-full rounded-sm border border-border bg-surface px-3.5 py-2 text-sm text-foreground focus:border-secondary focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="article-content"
                        className="block text-xs font-bold text-muted-foreground"
                      >
                        Texto completo (separe parágrafos com uma linha em branco) *
                      </label>
                      <textarea
                        id="article-content"
                        rows={8}
                        required
                        value={formContent}
                        onChange={(e) => setFormContent(e.target.value)}
                        placeholder="Escreva o texto completo aqui..."
                        className="mt-1.5 w-full rounded-sm border border-border bg-surface px-3.5 py-2.5 text-sm leading-relaxed text-foreground focus:border-secondary focus:outline-none"
                      />
                    </div>

                    <label className="flex cursor-pointer items-center gap-3 text-sm text-foreground">
                      <input
                        type="checkbox"
                        checked={formPublished}
                        onChange={(e) => setFormPublished(e.target.checked)}
                        className="h-4 w-4 accent-secondary"
                      />
                      <span>Publicar imediatamente para visitantes do site</span>
                    </label>

                    {editorError && (
                      <div className="flex items-center gap-2 rounded-sm border border-error/50 bg-surface px-3 py-2.5 text-xs text-error">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{editorError}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border pt-4">
                      <button
                        type="button"
                        onClick={() => setEditorOpen(false)}
                        className="min-h-[44px] rounded-sm border border-border px-5 py-2 text-sm text-muted-foreground hover:text-foreground"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        disabled={editorBusy}
                        className="min-h-[44px] rounded-sm bg-gradient-gold px-6 py-2 text-sm font-bold text-secondary-foreground shadow-gold-accent hover:brightness-105 disabled:opacity-60"
                      >
                        {editorBusy
                          ? 'Salvando...'
                          : editingArticleId
                            ? 'Salvar alterações'
                            : 'Publicar artigo'}
                      </button>
                    </div>
                  </form>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
