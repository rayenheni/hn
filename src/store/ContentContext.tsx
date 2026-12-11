import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { defaultArticles, type Article } from '../data/articles';
import { faqs as defaultFaqs, services as defaultServices, steps as defaultSteps, timeline as defaultTimeline, values as defaultValues } from '../data/site';

export type Service = { slug: string; title: string; short: string; description: string; topics: string[] };
export type Faq = { question: string; answer: string };
export type TimelineItem = { period: string; title: string; text: string };
export type Value = { title: string; text: string };
export type Step = { title: string; text: string; detail: string };

export type SiteSettings = {
  name: string;
  role: string;
  email: string;
  phone: string;
  address: string;
  hours: string;
  heroKicker: string;
  heroScript: string;
  heroScriptAccent: string;
  heroDescription: string;
  aboutLead: string;
  aboutTitle: string;
  aboutTitleAccent: string;
  aboutP1: string;
  aboutP2: string;
  signature: string;
  footerNote: string;
  portrait: string;
  cabinetPhoto: string;
  heroImage: string;
};

export type Message = {
  id: string;
  name: string;
  email: string;
  phone: string;
  domain: string;
  message: string;
  createdAt: string;
  read: boolean;
};

export type Content = {
  site: SiteSettings;
  services: Service[];
  faqs: Faq[];
  steps: Step[];
  values: Value[];
  timeline: TimelineItem[];
  articles: Article[];
};

const defaultSite: SiteSettings = {
  name: 'Hanen Sayari',
  role: 'Avocate',
  email: 'contact@cabinet-hanensayari.tn',
  phone: '',
  address: '',
  hours: 'Du lundi au vendredi, sur rendez-vous',
  heroKicker: "Cabinet d'avocat · Conseil & défense",
  heroScript: 'La force du droit,',
  heroScriptAccent: "l'écoute en plus.",
  heroDescription: 'À vos côtés pour défendre vos droits avec exigence, clarté et engagement.',
  aboutLead: 'Parce que derrière chaque dossier, il y a une histoire qui mérite d’être entendue.',
  aboutTitle: 'Une défense juste.',
  aboutTitleAccent: 'Un engagement entier.',
  aboutP1: 'Maître Hanen Sayari vous accompagne avec une approche fondée sur l’écoute, la rigueur et la confiance. Chaque situation est unique, chaque réponse juridique doit l’être aussi.',
  aboutP2: 'Du premier échange à la résolution de votre affaire, le cabinet place vos intérêts au cœur de sa démarche et vous aide à avancer avec sérénité.',
  signature: '« Chaque dossier raconte une histoire. Mon rôle est de la comprendre, de la traduire en droit et de la défendre. »',
  footerNote: 'Le cabinet accompagne les personnes et les entreprises avec écoute, rigueur et engagement.',
  portrait: '/images/hanen-portrait.png',
  cabinetPhoto: '/images/hanen-cabinet.jpg',
  heroImage: '/images/hero-law.jpg',
};

export const defaultContent: Content = {
  site: defaultSite,
  services: defaultServices,
  faqs: defaultFaqs,
  steps: defaultSteps,
  values: defaultValues,
  timeline: defaultTimeline,
  articles: defaultArticles,
};

type ContentContextValue = {
  content: Content;
  messages: Message[];
  updateSite: (patch: Partial<SiteSettings>) => void;
  saveArticle: (article: Article) => void;
  deleteArticle: (slug: string) => void;
  saveServices: (services: Service[]) => void;
  saveFaqs: (faqs: Faq[]) => void;
  saveSteps: (steps: Step[]) => void;
  saveValues: (values: Value[]) => void;
  saveTimeline: (timeline: TimelineItem[]) => void;
  addMessage: (message: Omit<Message, 'id' | 'createdAt' | 'read'>) => Promise<void>;
  refreshMessages: () => Promise<void>;
  refreshAdminContent: () => Promise<void>;
  markMessage: (id: string, read: boolean) => void;
  deleteMessage: (id: string) => void;
  exportData: () => void;
  importData: (raw: string) => boolean;
  resetData: () => void;
};

const ContentContext = createContext<ContentContextValue | null>(null);

async function api(path: string, options?: RequestInit) {
  const response = await fetch(path, { ...options, headers: { 'Content-Type': 'application/json', ...options?.headers }, cache: 'no-store' });
  const isJson = response.headers.get('content-type')?.includes('application/json');
  if (!response.ok || !isJson) {
    const err = new Error(`HTTP ${response.status}`) as Error & { status?: number; isJson?: boolean };
    err.status = response.status;
    err.isJson = Boolean(isJson);
    throw err;
  }
  return response.json();
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<Content>(defaultContent);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const contentRef = useRef(content);
  const queue = useRef<Promise<void>>(Promise.resolve());
  useEffect(() => {
    if (import.meta.env.VITE_PREVIEW_MODE === 'true') { setLoading(false); return; }
    let cancelled = false;
    api('/api/content').then(data => {
      if (!cancelled) { if (data) { contentRef.current = data; setContent(data); } setLoading(false); }
    }).catch(() => {
      if (!cancelled) {
        // Static/Netlify hosting or Vite dev does not run Cloudflare Pages Functions.
        // Fall back gracefully to bundled default content.
        setLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, []);

  const value = useMemo<ContentContextValue>(() => {
    const save = (transform: (current: Content) => Content) => {
      const next = transform(contentRef.current);
      contentRef.current = next;
      setContent(next);
      // Serialize writes so rapid edits cannot arrive out of order.
      queue.current = queue.current.catch(() => {}).then(async () => {
        try { await api('/api/admin/content', { method: 'PUT', body: JSON.stringify(next) }); }
        catch { window.alert('Échec de l’enregistrement sur le serveur. Vos modifications ne sont pas publiées. Vérifiez votre connexion et réessayez.'); }
      });
    };
    const refreshMessages = async () => {
      try { setMessages(await api('/api/admin/messages')); }
      catch { window.alert('Impossible de charger les messages. Vérifiez votre connexion et vos droits.'); }
    };
    const changeMessage = async (id: string, method: string, body?: string) => {
      try { await api(`/api/admin/messages/${encodeURIComponent(id)}`, { method, body }); await refreshMessages(); }
      catch { window.alert('Impossible de modifier le message.'); }
    };
    return {
      content, messages, refreshMessages,
      refreshAdminContent: async () => { const data = await api('/api/admin/content'); if (data) { contentRef.current = data; setContent(data); } },
      updateSite: patch => save(current => ({ ...current, site: { ...current.site, ...patch } })),
      saveArticle: article => save(current => ({ ...current, articles: current.articles.some(item => item.slug === article.slug) ? current.articles.map(item => item.slug === article.slug ? article : item) : [article, ...current.articles] })),
      deleteArticle: slug => save(current => ({ ...current, articles: current.articles.filter(item => item.slug !== slug) })),
      saveServices: services => save(current => ({ ...current, services })),
      saveFaqs: faqs => save(current => ({ ...current, faqs })),
      saveSteps: steps => save(current => ({ ...current, steps })),
      saveValues: values => save(current => ({ ...current, values })),
      saveTimeline: timeline => save(current => ({ ...current, timeline })),
      addMessage: async message => {
        try {
          await api('/api/messages', { method: 'POST', body: JSON.stringify(message) });
        } catch (error) {
          const err = error as { status?: number; isJson?: boolean };
          const endpointMissing = err.status === 404 || err.status === 405 || err.isJson === false;
          if (import.meta.env.DEV || !endpointMissing) throw error;
          const body = new URLSearchParams({
            'form-name': 'contact',
            name: message.name,
            email: message.email,
            phone: message.phone,
            domain: message.domain,
            message: message.message,
          });
          const response = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: body.toString(),
          });
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
        }
      },
      markMessage: (id, read) => { void changeMessage(id, 'PATCH', JSON.stringify({ read })); },
      deleteMessage: id => { void changeMessage(id, 'DELETE'); },
      exportData: () => {
        const url = URL.createObjectURL(new Blob([JSON.stringify({ content, messages }, null, 2)], { type: 'application/json' }));
        const anchor = document.createElement('a'); anchor.href = url; anchor.download = `cabinet-hanen-sayari-${new Date().toISOString().slice(0, 10)}.json`; anchor.click(); URL.revokeObjectURL(url);
      },
      importData: raw => {
        try {
          const parsed = JSON.parse(raw) as { content?: Content };
          if (!parsed.content?.site || !['articles', 'services', 'faqs', 'steps', 'values', 'timeline'].every(key => Array.isArray(parsed.content?.[key as keyof Content]))) return false;
          save(() => parsed.content!); return true;
        } catch { return false; }
      },
      resetData: () => save(() => defaultContent),
    };
  }, [content, messages]);
  if (loading) return <p>Chargement du site…</p>;
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const context = useContext(ContentContext);
  if (!context) throw new Error('useContent must be used within ContentProvider');
  return context;
}
