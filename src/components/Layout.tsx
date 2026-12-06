import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { navigation } from '../data/site';
import { Arrow, ScaleMark } from './UI';
import { useContent } from '../store/ContentContext';

const pageTitles: Record<string, string> = {
  '/': 'Avocate, conseil & défense',
  '/le-cabinet': 'Le cabinet',
  '/expertises': 'Domaines d’expertise',
  '/notre-approche': 'Notre approche',
  '/questions': 'Questions fréquentes',
  '/articles': 'Articles & analyses',
  '/contact': 'Prendre contact',
  '/mentions-legales': 'Mentions légales',
  '/confidentialite': 'Politique de confidentialité',
};

function ScrollManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { content } = useContent();
  const { site } = content;
  const isHome = pathname === '/';

  useEffect(() => {
    const slug = pathname.startsWith('/articles/') ? pathname.replace('/articles/', '') : '';
    const article = content.articles.find(item => item.slug === slug);
    const label = article ? article.title : pageTitles[pathname] || 'Avocate';
    document.title = `${label} | Maître ${site.name}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', article ? article.excerpt : `${site.heroDescription} Cabinet de Maître ${site.name}, ${site.role.toLowerCase()}.`);
  }, [pathname, content.articles, site]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 25);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('menu-locked', menuOpen);
    return () => document.body.classList.remove('menu-locked');
  }, [menuOpen]);

  return <div className="site-shell">
    <ScrollManager />
    <header className={`site-header ${(scrolled || !isHome) && !menuOpen ? 'header-scrolled' : ''} ${menuOpen ? 'header-menu-open' : ''}`}>
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Hanen Sayari, retour à l'accueil">
          <ScaleMark />
          <span className="brand-name"><strong>{site.name}</strong><small>{site.role.toUpperCase()}</small></span>
        </Link>
        <nav className={`nav ${menuOpen ? 'nav-mobile-open' : ''}`} aria-label="Navigation principale">
          {navigation.map(item => <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'nav-active' : ''}`}>{item.label}</NavLink>)}
          <Link className="nav-contact" to="/contact">Prendre rendez-vous <Arrow diagonal /></Link>
          <div className="nav-mobile-contact"><span>Un premier échange confidentiel</span><a href={`mailto:${site.email}`}>{site.email}</a><a href="./?admin=1" className="nav-mobile-admin">Espace du cabinet →</a></div>
        </nav>
        <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} type="button" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      </div>
    </header>

    <main key={pathname} className="page-main"><Outlet /></main>

    <footer className="footer footer-rich">
      <div className="container footer-top">
        <div className="footer-brand-col">
          <Link className="brand footer-brand" to="/"><ScaleMark /><span className="brand-name"><strong>{site.name}</strong><small>{site.role.toUpperCase()}</small></span></Link>
          <p className="footer-tagline">Le droit à vos côtés.<br />La confiance pour avancer.</p>
          <p className="footer-note">{site.footerNote}</p>
        </div>
        <div className="footer-col">
          <p className="footer-title">Navigation</p>
          {navigation.map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-col">
          <p className="footer-title">Le cabinet</p>
          <span>{site.hours}</span>
          {site.address && <span>{site.address}</span>}
          {site.phone && <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <div className="footer-col footer-articles-col">
          <p className="footer-title">Ressources</p>
          <Link to="/articles">Articles & analyses</Link>
          <Link to="/questions">Questions fréquentes</Link>
          <Link to="/notre-approche">Notre méthode</Link>
        </div>
      </div>
      <div className="container footer-legal"><span>© {new Date().getFullYear()} Cabinet Maître {site.name}. Tous droits réservés.</span><span>Les contenus publiés sont informatifs et ne constituent pas une consultation juridique.</span><div className="footer-legal-links"><Link to="/mentions-legales">Mentions légales</Link><Link to="/confidentialite">Confidentialité</Link><a href="./?admin=1" className="footer-admin-link">Espace du cabinet</a></div></div>
    </footer>
  </div>;
}
