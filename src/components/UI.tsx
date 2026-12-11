import { useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { faqs } from '../data/site';
import type { Article } from '../data/articles';
import { useContent } from '../store/ContentContext';
import { useLanguage } from '../i18n/Language';

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal
    ? <svg width="19" height="19" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 16 16 4M6 4h10v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
    : <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function ScaleMark() {
  return <svg className="scale-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="1.2" opacity=".65" /><path d="M32 14v37M18 23h28M24 52h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><path d="m18 23-7 15a8 8 0 0 0 14 0l-7-15Zm28 0-7 15a8 8 0 0 0 14 0l-7-15Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></svg>;
}

export function Label({ number, children }: { number: string; children: ReactNode }) {
  return <p className="section-label"><span className="label-line" /><span className="label-number">{number}</span>{children}</p>;
}

export function SectionTop({ number, children, aside }: { number: string; children: ReactNode; aside?: string }) {
  return <div className="section-top reveal"><Label number={number}>{children}</Label>{aside && <span className="section-aside">{aside}</span>}</div>;
}

export function PageHero({ label, title, intro, aside, number = '01' }: { label: string; title: ReactNode; intro: string; aside?: ReactNode; number?: string }) {
  const { language } = useLanguage();
  const home = language === 'ar' ? 'الرئيسية' : language === 'en' ? 'Home' : 'Accueil';
  return <section className="page-hero">
    <div className="page-hero-glow" aria-hidden="true" />
    <div className="container">
      <div className="page-crumb"><Link to="/">{home}</Link><span>/</span><span>{label}</span></div>
      <div className="page-hero-grid">
        <div className="reveal"><Label number={number}>{label}</Label><h1>{title}</h1></div>
        <div className="page-hero-aside reveal"><p>{intro}</p>{aside}</div>
      </div>
      <div className="page-hero-rule" />
    </div>
  </section>;
}

export function CTABand({ title = 'Votre situation mérite', accent = 'une attention particulière.', text = 'Le cabinet vous accueille pour un premier échange confidentiel et vous aide à identifier les prochaines étapes.' }: { title?: string; accent?: string; text?: string }) {
  const { language } = useLanguage();
  const label = language === 'ar' ? 'تواصل أول' : language === 'en' ? 'FIRST CONVERSATION' : 'PREMIER ÉCHANGE';
  const action = language === 'ar' ? 'حجز موعد' : language === 'en' ? 'Book an appointment' : 'Prendre rendez-vous';
  return <section className="cta-band"><div className="container cta-grid"><div><Label number="01">{label}</Label><h2>{title} <em>{accent}</em></h2></div><div className="cta-side"><p>{text}</p><Link className="button button-dark" to="/contact">{action} <Arrow /></Link></div></div></section>;
}

const consultationModes = ['Au cabinet', 'Visioconférence', 'Téléphone'] as const;

export function ContactForm({ dark = true, defaultDomain }: { dark?: boolean; defaultDomain?: string }) {
  const { content, addMessage } = useContent();
  const [status, setStatus] = useState('');
  const [isError, setIsError] = useState(false);
  const [mode, setMode] = useState<string>(consultationModes[0]);
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const domain = String(data.get('domain') || 'Premier contact');
    const name = String(data.get('name') || '');
    const email = String(data.get('email') || '');
    const phone = String(data.get('phone') || '');
    const rawMessage = String(data.get('message') || '').trim();
    const message = `[Mode souhaité : ${mode}]\n\n${rawMessage}`;
    setIsError(false);
    setStatus('Envoi en cours…');
    try {
      await addMessage({ name, email, phone, domain, message });
      setStatus('Votre demande a bien été transmise au cabinet. Une réponse vous sera apportée sous 24 à 48h ouvrées.');
      form.reset();
      setMode(consultationModes[0]);
    } catch {
      setIsError(true);
      setStatus('L’envoi a échoué. Veuillez réessayer ou contacter le cabinet directement par e-mail.');
    }
  };

  if (import.meta.env.VITE_PREVIEW_MODE === 'true') return <p role="note" style={{ padding: '1.5rem', color: 'inherit', border: '1px solid currentColor' }}>Aperçu du site : le formulaire de contact est désactivé. N’envoyez pas de données personnelles dans cette version.</p>;

  return <form className={`contact-form ${dark ? '' : 'contact-form-light'}`} onSubmit={handleSubmit}>
    <div className="form-row">
      <label>Votre nom <input name="name" type="text" autoComplete="name" placeholder="Nom et prénom" required /></label>
      <label>Votre e-mail <input name="email" type="email" autoComplete="email" placeholder="exemple@email.com" required /></label>
    </div>
    <div className="form-row">
      <label>Votre numéro <span className="optional">(facultatif)</span><input name="phone" type="tel" autoComplete="tel" placeholder="Votre numéro" /></label>
      <label>Nature de la demande <select name="domain" defaultValue={defaultDomain || 'Premier contact'}><option>Premier contact</option>{content.services.map(service => <option key={service.slug}>{service.title}</option>)}<option>Autre demande</option></select></label>
    </div>
    <div className="form-mode-group" role="group" aria-label="Format d'échange souhaité">
      <span className="form-mode-label">Format d’échange souhaité</span>
      <div className="form-mode-options">
        {consultationModes.map(item => (
          <button
            key={item}
            type="button"
            className={`form-mode-pill ${mode === item ? 'is-active' : ''}`}
            aria-pressed={mode === item}
            onClick={() => setMode(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
    <label>Votre message <textarea name="message" rows={4} placeholder="Décrivez brièvement votre demande..." required /></label>
    <div className="form-bottom"><p>Réponse confidentielle sous 24 à 48h ouvrées. Évitez de transmettre des documents sensibles.</p><button className="button button-gold" type="submit">Envoyer mon message <Arrow /></button></div>
    {status && <p className={`form-status ${isError ? 'is-error' : ''}`} role="status">{status}</p>}
  </form>;
}

export function ArticleCard({ article, large = false }: { article: Article; large?: boolean }) {
  return <article className={`article-card ${large ? 'article-card-large' : ''}`}>
    <Link to={`/articles/${article.slug}`} className="article-card-image" aria-label={`Lire : ${article.title}`}>
      <img src={article.cover || '/images/articles/law-book.jpg'} alt={article.imageAlt || article.title} loading="lazy" />
      <span className="article-category">{article.category}</span>
    </Link>
    <div className="article-card-body">
      <p className="article-meta"><span>{article.date}</span><span>·</span><span>{article.readTime} de lecture</span></p>
      <h3><Link to={`/articles/${article.slug}`}>{article.title}</Link></h3>
      <p className="article-excerpt">{article.excerpt}</p>
      <Link className="article-read" to={`/articles/${article.slug}`}>Lire l’article <Arrow diagonal /></Link>
    </div>
  </article>;
}

export function FaqList({ limit, items = faqs }: { limit?: number; items?: typeof faqs }) {
  const [open, setOpen] = useState<number | null>(0);
  const shown = typeof limit === 'number' ? items.slice(0, limit) : items;
  return <div className="faq-list">{shown.map((faq, index) => <div className={`faq-item ${open === index ? 'faq-open' : ''}`} key={faq.question}>
    <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}><span>{faq.question}</span><span className="faq-plus">{open === index ? '−' : '+'}</span></button>
    <div className="faq-answer"><p>{faq.answer}</p></div>
  </div>)}</div>;
}

export function PortraitCard({ className = '', name }: { className?: string; name?: string }) {
  const { content } = useContent();
  const displayName = name || `Maître ${content.site.name}`;
  return <figure className={`page-portrait ${className}`}>
    <img src={content.site.portrait} alt={`${displayName}, ${content.site.role.toLowerCase()}`} loading="lazy" />
    <figcaption><span>{displayName}</span><em>{content.site.role} · Conseil & défense</em></figcaption>
  </figure>;
}
