import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Arrow, ArticleCard, CTABand, Label, PageHero } from '../components/UI';
import { useContent } from '../store/ContentContext';

export default function Articles() {
  const { content } = useContent();
  const articles = content.articles.filter(article => article.status !== 'draft');
  const articleCategories = ['Tous', ...Array.from(new Set(articles.map(article => article.category)))];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Tous');
  const featured = articles.find(article => article.featured) || articles[0];
  const isFiltering = query.trim() !== '' || category !== 'Tous';
  const results = useMemo(() => {
    const search = query.trim().toLocaleLowerCase('fr');
    return articles.filter(article => {
      const matchesCategory = category === 'Tous' || article.category === category;
      const matchesSearch = !search || `${article.title} ${article.excerpt} ${article.category}`.toLocaleLowerCase('fr').includes(search);
      return matchesCategory && matchesSearch;
    });
  }, [articles, query, category]);
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    articles.forEach(article => map.set(article.category, (map.get(article.category) || 0) + 1));
    return map;
  }, [articles]);
  const listing = isFiltering ? results : results.filter(article => article.slug !== featured.slug);

  return <>
    <PageHero number="01" label="ARTICLES & ANALYSES" title={<>Comprendre le droit,<br /><em>un article à la fois.</em></>} intro="Des repères clairs sur les questions juridiques qui traversent la vie des personnes et des entreprises. Des contenus informatifs, pensés pour vous aider à poser les bonnes questions." aside={<div className="hero-facts"><div><strong>{articles.length.toString().padStart(2, '0')}</strong><span>articles publiés</span></div><div><strong>{articleCategories.length - 1}</strong><span>thématiques</span></div><div><strong>FR</strong><span>langue de publication</span></div></div>} />

    {!isFiltering && featured && <section className="featured-story section-pad"><div className="container">
      <div className="featured-heading reveal"><Label number="02">À LA UNE</Label><span className="featured-note">Sélection du cabinet</span></div>
      <Link className="featured-article reveal" to={`/articles/${featured.slug}`}>
        <figure><img src={featured.cover || '/images/articles/law-book.jpg'} alt={featured.imageAlt || featured.title} /><span className="article-category">{featured.category}</span></figure>
        <div className="featured-content"><p className="article-meta">{featured.date} <span>·</span> {featured.readTime} de lecture</p><h2>{featured.title}</h2><p>{featured.excerpt}</p><span className="featured-read">Lire l’analyse <Arrow diagonal /></span><div className="featured-foot"><span>Par Maître Hanen Sayari</span><span>Article {articles.indexOf(featured) + 1}/{articles.length}</span></div></div>
      </Link>
    </div></section>}

    <section className="journal-index section-pad"><div className="container">
      <div className="index-heading reveal"><div><Label number="03">{isFiltering ? 'VOS RÉSULTATS' : 'TOUTES LES PUBLICATIONS'}</Label><h2>{isFiltering ? 'Vos résultats.' : 'Le journal du cabinet.'}</h2></div><p>{isFiltering ? `${results.length} article${results.length > 1 ? 's' : ''} correspondant à votre recherche.` : 'Prenez le temps de comprendre avant d’agir. Ces articles ne remplacent pas un conseil personnalisé.'}</p></div>
      <div className="article-toolbar reveal">
        <div className="category-filters" aria-label="Filtrer par thématique">{articleCategories.map(item => <button type="button" key={item} className={category === item ? 'is-active' : ''} onClick={() => setCategory(item)}>{item} <span>({item === 'Tous' ? articles.length : (counts.get(item) || 0)})</span></button>)}</div>
        <label className="article-search"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" /><path d="m13.5 13.5 3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg><input type="search" placeholder="Rechercher un sujet..." value={query} onChange={event => setQuery(event.target.value)} aria-label="Rechercher un article" />{query && <button type="button" onClick={() => setQuery('')} aria-label="Effacer la recherche">×</button>}</label>
      </div>
      {listing.length > 0 ? <div className="article-grid article-grid-index">{listing.map(article => <div className="reveal" key={article.slug}><ArticleCard article={article} /></div>)}</div> : <div className="article-empty"><span>◦</span><h3>Aucun article ne correspond à votre recherche.</h3><p>Essayez un autre mot-clé ou parcourez toutes les thématiques.</p><button className="underlined-link" type="button" onClick={() => { setQuery(''); setCategory('Tous'); }}>Réinitialiser les filtres <Arrow diagonal /></button></div>}
      {isFiltering && results.length > 0 && <div className="article-reset"><button className="underlined-link" type="button" onClick={() => { setQuery(''); setCategory('Tous'); }}>Voir toutes les publications <Arrow diagonal /></button></div>}
      <div className="journal-note reveal"><span>Note du cabinet</span><p>Les articles sont mis à disposition à titre d’information générale. Ils ne constituent ni une consultation juridique, ni un avis personnalisé. Pour toute décision, prenez conseil auprès d’un avocat.</p><Link className="underlined-link" to="/contact">Poser une question au cabinet <Arrow diagonal /></Link></div>
    </div></section>

    <CTABand title="Une question après" accent="votre lecture ?" text="Chaque situation est différente. Le cabinet peut vous aider à faire le lien entre les principes exposés et votre dossier." />
  </>;
}
