import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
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

const STORAGE_KEY = 'hanen_sayari_content_v1';
export const MESSAGES_KEY = 'hanen_sayari_messages_v1';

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
  portrait: '/images/hanen-hero.jpg',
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

function readStoredContent(): Content {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultContent;
    const parsed = JSON.parse(raw) as Partial<Content>;
    return {
      ...defaultContent,
      ...parsed,
      site: { ...defaultSite, ...(parsed.site || {}) },
    };
  } catch {
    return defaultContent;
  }
}

function readMessages(): Message[] {
  try {
    const raw = localStorage.getItem(MESSAGES_KEY);
    return raw ? (JSON.parse(raw) as Message[]) : [];
  } catch {
    return [];
  }
}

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
  addMessage: (message: Omit<Message, 'id' | 'createdAt' | 'read'>) => void;
  markMessage: (id: string, read: boolean) => void;
  deleteMessage: (id: string) => void;
  exportData: () => void;
  importData: (raw: string) => boolean;
  resetData: () => void;
};

const ContentContext = createContext<ContentContextValue | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<Content>(readStoredContent);
  const [messages, setMessages] = useState<Message[]>(readMessages);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch {
      window.alert('Espace de stockage saturé. Utilisez des images plus légères ou exportez vos données.');
    }
  }, [content]);

  useEffect(() => {
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
  }, [messages]);

  const value = useMemo<ContentContextValue>(() => ({
    content,
    messages,
    updateSite: patch => setContent(current => ({ ...current, site: { ...current.site, ...patch } })),
    saveArticle: article => setContent(current => {
      const exists = current.articles.some(item => item.slug === article.slug);
      return { ...current, articles: exists ? current.articles.map(item => item.slug === article.slug ? article : item) : [article, ...current.articles] };
    }),
    deleteArticle: slug => setContent(current => ({ ...current, articles: current.articles.filter(item => item.slug !== slug) })),
    saveServices: services => setContent(current => ({ ...current, services })),
    saveFaqs: faqs => setContent(current => ({ ...current, faqs })),
    saveSteps: steps => setContent(current => ({ ...current, steps })),
    saveValues: values => setContent(current => ({ ...current, values })),
    saveTimeline: timeline => setContent(current => ({ ...current, timeline })),
    addMessage: message => setMessages(current => [{ ...message, id: crypto.randomUUID(), createdAt: new Date().toISOString(), read: false }, ...current]),
    markMessage: (id, read) => setMessages(current => current.map(message => message.id === id ? { ...message, read } : message)),
    deleteMessage: id => setMessages(current => current.filter(message => message.id !== id)),
    exportData: () => {
      const blob = new Blob([JSON.stringify({ content, messages }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `cabinet-hanen-sayari-${new Date().toISOString().slice(0, 10)}.json`;
      anchor.click();
      URL.revokeObjectURL(url);
    },
    importData: raw => {
      try {
        const parsed = JSON.parse(raw) as { content?: Partial<Content>; messages?: Message[] };
        if (!parsed.content?.site) return false;
        setContent({ ...defaultContent, ...parsed.content, site: { ...defaultSite, ...parsed.content.site } } as Content);
        if (Array.isArray(parsed.messages)) setMessages(parsed.messages);
        return true;
      } catch {
        return false;
      }
    },
    resetData: () => {
      setContent(defaultContent);
      setMessages([]);
    },
  }), [content, messages]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const context = useContext(ContentContext);
  if (!context) throw new Error('useContent must be used within ContentProvider');
  return context;
}
