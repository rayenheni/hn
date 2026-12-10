import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { navigation } from '../data/site';
import { Arrow, ScaleMark } from './UI';
import { useContent } from '../store/ContentContext';
import { useLanguage } from '../i18n/Language';
import { LocalizedPages } from '../i18n/LocalizedPages';
import '../i18n/language.css';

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
  const { language, setLanguage } = useLanguage();
  const labels = language === 'ar' ? ['المكتب', 'مجالات التدخل', 'منهجيتنا', 'الأسئلة الشائعة', 'المقالات'] : language === 'en' ? ['The firm', 'Practice areas', 'Our approach', 'Questions', 'Articles'] : navigation.map(item => item.label);
  const localized = (fr: string, en: string, ar: string) => language === 'ar' ? ar : language === 'en' ? en : fr;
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
          {navigation.map((item, index) => <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'nav-active' : ''}`}>{labels[index]}</NavLink>)}
          <Link className="nav-contact" to="/contact">{localized('Prendre rendez-vous', 'Contact us', 'اتصل بنا')} <Arrow diagonal /></Link>
          <div className="nav-mobile-contact"><span>{localized('Un premier échange confidentiel', 'A confidential first conversation', 'لقاء أول في سرية')}</span><a href={`mailto:${site.email}`}>{site.email}</a><a href="./?admin=1" className="nav-mobile-admin">{localized('Espace du cabinet', 'Administration', 'إدارة المكتب')} →</a></div>
        </nav>
        <label className="language-selector"><span className="sr-only">{localized('Langue', 'Language', 'اللغة')}</span><select value={language} onChange={event => setLanguage(event.target.value as 'fr' | 'en' | 'ar')} aria-label={localized('Choisir la langue', 'Choose language', 'اختيار اللغة')}><option value="fr">FR</option><option value="en">EN</option><option value="ar">العربية</option></select></label>
        <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} type="button" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      </div>
    </header>

    <main key={pathname} className="page-main">{language === 'fr' ? <Outlet /> : <LocalizedPages />}</main>

    <footer className="footer footer-rich">
      <div className="container footer-top">
        <div className="footer-brand-col">
          <Link className="brand footer-brand" to="/"><ScaleMark /><span className="brand-name"><strong>{site.name}</strong><small>{site.role.toUpperCase()}</small></span></Link>
          <p className="footer-tagline">{localized('Le droit à vos côtés.', 'The law by your side.', 'القانون إلى جانبكم.')}<br />{localized('La confiance pour avancer.', 'Confidence to move forward.', 'الثقة للمضي قدماً.')}</p>
          <p className="footer-note">{language === 'fr' ? site.footerNote : localized('', 'Advice and representation with care and commitment.', 'استشارة ودفاع بعناية والتزام.')}</p>
        </div>
        <div className="footer-col">
          <p className="footer-title">{localized('Navigation', 'Navigation', 'التصفح')}</p>
          {navigation.map((item, index) => <Link key={item.to} to={item.to}>{labels[index]}</Link>)}
          <Link to="/contact">{localized('Contact', 'Contact', 'اتصل بنا')}</Link>
        </div>
        <div className="footer-col">
          <p className="footer-title">{localized('Le cabinet', 'The firm', 'المكتب')}</p>
          <span>{language === 'fr' ? site.hours : localized('', 'Monday to Friday, by appointment', 'من الاثنين إلى الجمعة، بموعد مسبق')}</span>
          {site.address && <span>{site.address}</span>}
          {site.phone && <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <div className="footer-col footer-articles-col">
          <p className="footer-title">{localized('Ressources', 'Resources', 'الموارد')}</p>
          <Link to="/articles">{localized('Articles & analyses', 'Articles and insights', 'المقالات والتحليلات')}</Link>
          <Link to="/questions">{localized('Questions fréquentes', 'Frequently asked questions', 'الأسئلة الشائعة')}</Link>
          <Link to="/notre-approche">{localized('Notre méthode', 'Our approach', 'منهجيتنا')}</Link>
        </div>
      </div>
      <div className="container footer-legal"><span>© {new Date().getFullYear()} Cabinet Maître {site.name}. {localized('Tous droits réservés.', 'All rights reserved.', 'جميع الحقوق محفوظة.')}</span><span>{localized('Les contenus publiés sont informatifs et ne constituent pas une consultation juridique.', 'Content is for information only and does not constitute legal advice.', 'المحتوى للإعلام فقط ولا يُعد استشارة قانونية.')}</span><div className="footer-legal-links"><Link to="/mentions-legales">{localized('Mentions légales', 'Legal notice', 'الإشعارات القانونية')}</Link><Link to="/confidentialite">{localized('Confidentialité', 'Privacy', 'الخصوصية')}</Link><a href="./?admin=1" className="footer-admin-link">{localized('Espace du cabinet', 'Administration', 'إدارة المكتب')}</a></div></div>
    </footer>
  </div>;
}
