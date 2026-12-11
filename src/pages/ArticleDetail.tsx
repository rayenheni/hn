import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Arrow, ArticleCard, Label } from '../components/UI';
import { useContent } from '../store/ContentContext';

export default function ArticleDetail() {
  const { slug } = useParams();
  const { content } = useContent();
  const articles = content.articles.filter(item => item.status !== 'draft');
  const article = articles.find(item => item.slug === slug);
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) { setProgress(0); return; }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, [slug]);

  if (!article) return <section className="not-found section-pad"><div className="container"><span>404</span><h1>Cet article est<br /><em>introuvable.</em></h1><p>Le contenu recherché a peut-être été déplacé. Retrouvez toutes nos analyses dans le journal du cabinet.</p><Link className="button button-gold" to="/articles">Retour aux articles <Arrow /></Link></div></section>;

  const related = articles.filter(item => item.slug !== article.slug && item.category === article.category);
  const fallback = articles.filter(item => item.slug !== article.slug && item.category !== article.category);
  const suggestions = [...related, ...fallback].slice(0, 3);
  const headings = article.sections.map((section, index) => ({ heading: section.heading, id: `section-${index}` })).filter(item => Boolean(item.heading));

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return <>
    <div className="reading-progress" aria-hidden="true"><div className="reading-progress-bar" style={{ width: `${progress}%` }} /></div>
    <article>
      <header className="article-hero">
        <div className="container">
          <div className="page-crumb page-crumb-light"><Link to="/">Accueil</Link><span>/</span><Link to="/articles">Articles</Link><span>/</span><span>{article.category}</span></div>
          <div className="article-hero-grid">
            <div className="reveal"><span className="article-hero-category">{article.category}</span><h1>{article.title}</h1><p className="article-hero-excerpt">{article.excerpt}</p></div>
            <div className="article-hero-meta reveal"><div><span>PUBLIÉ LE</span><strong>{article.date}</strong></div><div><span>LECTURE</span><strong>{article.readTime}</strong></div><div><span>PAR</span><strong>Maître {content.site.name}</strong></div><button type="button" onClick={copyLink}>{copied ? 'Lien copié ✓' : 'Copier le lien'} <Arrow diagonal /></button></div>
          </div>
        </div>
      </header>

      <div className="container article-cover-wrap"><figure className="article-cover reveal"><img src={article.cover || '/images/articles/law-book.jpg'} alt={article.imageAlt || article.title} /></figure></div>

      <div className="container article-layout">
        <aside className="article-aside reveal">
          {headings.length > 0 && (
            <nav className="article-toc" aria-label="Sommaire de l'article">
              <Label number="§">SOMMAIRE</Label>
              <ol>
                {headings.map((item, idx) => (
                  <li key={item.id}>
                    <button type="button" onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}>
                      <span>0{idx + 1}</span>
                      {item.heading}
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="takeaways"><Label number="→">À RETENIR</Label><ul>{article.takeaways.map(point => <li key={point}>{point}</li>)}</ul><div className="takeaway-note"><span>Besoin d’un conseil personnalisé ?</span><Link to="/contact">Parler au cabinet <Arrow diagonal /></Link></div></div>
          <Link className="article-back" to="/articles">← Tous les articles</Link>
        </aside>
        <div className="article-content reveal">
          <div className="article-intro-rule"><span>Lecture</span><span>{article.readTime}</span></div>
          {article.sections.map((section, index) => <section key={`${section.heading}-${index}`} id={`section-${index}`}>
            {section.heading && <h2>{section.heading}</h2>}
            {section.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {section.list && <ul className="article-list">{section.list.map(item => <li key={item}>{item}</li>)}</ul>}
            {section.quote && <blockquote>{section.quote}</blockquote>}
          </section>)}
          <div className="article-disclaimer"><strong>Information juridique</strong><p>Cet article est publié à titre d’information générale et ne constitue pas une consultation juridique. Chaque situation étant particulière, il est recommandé de solliciter un avis personnalisé.</p></div>
          <div className="article-author"><img src={content.site.portrait} alt={`Maître ${content.site.name}`} /><div><span>ÉCRIT PAR</span><h3>Maître {content.site.name}</h3><p>Avocate · Conseil & défense</p><Link className="underlined-link" to="/le-cabinet">Découvrir le cabinet <Arrow diagonal /></Link></div></div>
          <div className="article-share"><span>Cet article vous a été utile ?</span><button type="button" onClick={copyLink}>{copied ? 'Lien copié ✓' : 'Partager le lien'} <Arrow diagonal /></button></div>
        </div>
      </div>
    </article>

    <section className="related section-pad"><div className="container"><div className="related-head reveal"><Label number="→">POURSUIVRE LA LECTURE</Label><h2>D’autres articles<br /><em>à découvrir.</em></h2><Link className="underlined-link" to="/articles">Toutes les publications <Arrow diagonal /></Link></div><div className="article-grid">{suggestions.map(item => <div className="reveal" key={item.slug}><ArticleCard article={item} /></div>)}</div></div></section>

    <section className="article-cta"><div className="container"><div><span>Votre situation ne ressemble à aucune autre.</span><h2>Parlons de <em>votre dossier.</em></h2></div><Link className="button button-gold" to="/contact">Contacter le cabinet <Arrow /></Link></div></section>
  </>;
}
