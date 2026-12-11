import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { navigation } from '../data/site';
import { Arrow, ScaleMark } from './UI';
import { useContent } from '../store/ContentContext';
import { useLanguage, type Language } from '../i18n/Language';
import { LocalizedPages } from '../i18n/LocalizedPages';
import '../i18n/language.css';

const titles: Record<Language, Record<string, string>> = {
  fr: { '/': 'Avocate, conseil & défense', '/le-cabinet': 'Le cabinet', '/expertises': 'Domaines d’expertise', '/notre-approche': 'Notre approche', '/questions': 'Questions fréquentes', '/articles': 'Articles & analyses', '/contact': 'Prendre contact', '/mentions-legales': 'Mentions légales', '/confidentialite': 'Politique de confidentialité' },
  en: { '/': 'Lawyer, advice & representation', '/le-cabinet': 'The firm', '/expertises': 'Practice areas', '/notre-approche': 'Our approach', '/questions': 'Frequently asked questions', '/articles': 'Articles & insights', '/contact': 'Contact the firm', '/mentions-legales': 'Legal notice', '/confidentialite': 'Privacy policy' },
  ar: { '/': 'محامية، استشارة ودفاع', '/le-cabinet': 'المكتب', '/expertises': 'مجالات التدخل', '/notre-approche': 'منهجيتنا', '/questions': 'الأسئلة الشائعة', '/articles': 'المقالات والتحليلات', '/contact': 'الاتصال بالمكتب', '/mentions-legales': 'الإشعارات القانونية', '/confidentialite': 'سياسة الخصوصية' },
};

const navLabels: Record<Language, string[]> = {
  fr: navigation.map(item => item.label),
  en: ['The firm', 'Practice areas', 'Our approach', 'Questions', 'Articles'],
  ar: ['المكتب', 'مجالات التدخل', 'منهجيتنا', 'الأسئلة الشائعة', 'المقالات'],
};

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const timer = window.setTimeout(() => {
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo(0, 0);
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function RevealObserver({ trigger }: { trigger: string }) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (!nodes.length) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      nodes.forEach(node => node.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px 80px 0px' },
    );
    nodes.forEach(node => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.05) node.classList.add('is-visible');
      else observer.observe(node);
    });
    return () => observer.disconnect();
  }, [trigger]);
  return null;
}

export default function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { content } = useContent();
  const { language, setLanguage } = useLanguage();
  const { site } = content;
  const labels = navLabels[language];
  const local = (fr: string, en: string, ar: string) => ({ fr, en, ar })[language];
  const lawyerName = language === 'ar' ? 'حنان السياري' : site.name;
  const role = local(site.role, 'LAWYER', 'محامية');
  const isHome = pathname === '/';

  useEffect(() => {
    const slug = pathname.startsWith('/articles/') ? pathname.slice('/articles/'.length) : '';
    const article = content.articles.find(item => item.slug === slug);
    const pageTitle = language === 'fr' && article ? article.title : titles[language][pathname] || local('Avocate', 'Lawyer', 'محامية');
    const professionalName = local(`Maître ${site.name}`, `${site.name}, Lawyer`, `الأستاذة ${lawyerName}`);
    document.title = `${pageTitle} | ${professionalName}`;
    const descriptions = {
      fr: article?.excerpt || `${site.heroDescription} Cabinet de Maître ${site.name}.`,
      en: `${site.name} provides clear, attentive legal advice and representation for individuals and businesses in Tunisia.`,
      ar: `تقدم الأستاذة ${lawyerName} الاستشارة القانونية والدفاع للأفراد والمؤسسات في تونس بكل وضوح واهتمام.`,
    };
    document.querySelector('meta[name="description"]')?.setAttribute('content', descriptions[language]);
  }, [pathname, content.articles, site, language, lawyerName]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 25);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setMenuOpen(false); }, [pathname, language]);
  useEffect(() => {
    document.body.classList.toggle('menu-locked', menuOpen);
    return () => document.body.classList.remove('menu-locked');
  }, [menuOpen]);

  return <div className="site-shell">
    <a className="skip-link" href="#main-content">{local('Aller au contenu principal', 'Skip to main content', 'الانتقال إلى المحتوى الرئيسي')}</a>
    <ScrollManager />
    <RevealObserver trigger={`${pathname}-${language}`} />
    <header className={`site-header ${(scrolled || !isHome) && !menuOpen ? 'header-scrolled' : ''} ${menuOpen ? 'header-menu-open' : ''}`}>
      <div className="header-inner">
        <Link className="brand" to="/" aria-label={local(`${site.name}, retour à l’accueil`, `${site.name}, return home`, `${lawyerName}، العودة إلى الرئيسية`)}>
          <ScaleMark />
          <span className="brand-name"><strong>{lawyerName}</strong><small>{role.toUpperCase()}</small></span>
        </Link>
        <nav className={`nav ${menuOpen ? 'nav-mobile-open' : ''}`} aria-label={local('Navigation principale', 'Main navigation', 'التصفح الرئيسي')}>
          {navigation.map((item, index) => <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'nav-active' : ''}`}>{labels[index]}</NavLink>)}
          <Link className="nav-contact" to="/contact">{local('Prendre rendez-vous', 'Contact us', 'اتصل بنا')} <Arrow diagonal /></Link>
          <div className="nav-mobile-contact"><span>{local('Un premier échange confidentiel', 'A confidential first conversation', 'تواصل أول في إطار من السرية')}</span><a href={`mailto:${site.email}`} dir="ltr">{site.email}</a><a href="./?admin=1" className="nav-mobile-admin">{local('Espace du cabinet', 'Firm administration', 'إدارة المكتب')} →</a></div>
        </nav>
        <div className="language-selector" role="group" aria-label={local('Choisir la langue', 'Choose language', 'اختيار اللغة')}>
          {([
            ['fr', 'FR', 'Français'],
            ['en', 'EN', 'English'],
            ['ar', 'ع', 'العربية'],
          ] as const).map(([code, short, full]) => (
            <button
              key={code}
              type="button"
              className={`language-option ${language === code ? 'is-active' : ''}`}
              aria-pressed={language === code}
              aria-label={full}
              lang={code}
              onClick={() => setLanguage(code)}
            >
              {short}
            </button>
          ))}
        </div>
        <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} type="button" aria-label={menuOpen ? local('Fermer le menu', 'Close menu', 'إغلاق القائمة') : local('Ouvrir le menu', 'Open menu', 'فتح القائمة')} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      </div>
    </header>

    <main id="main-content" key={`${pathname}-${language}`} className="page-main">{language === 'fr' ? <Outlet /> : <LocalizedPages />}</main>

    <footer className="footer footer-rich">
      <div className="container footer-top">
        <div className="footer-brand-col">
          <Link className="brand footer-brand" to="/"><ScaleMark /><span className="brand-name"><strong>{lawyerName}</strong><small>{role.toUpperCase()}</small></span></Link>
          <p className="footer-tagline">{local('Le droit à vos côtés.', 'The law by your side.', 'القانون إلى جانبكم.')}<br />{local('La confiance pour avancer.', 'Confidence to move forward.', 'والثقة للمضي قدماً.')}</p>
          <p className="footer-note">{language === 'fr' ? site.footerNote : local('', 'Legal advice and representation delivered with care, rigour and commitment.', 'استشارة قانونية ودفاع يقومان على العناية والجدية والالتزام.')}</p>
        </div>
        <div className="footer-col"><p className="footer-title">{local('Navigation', 'Navigation', 'التصفح')}</p>{navigation.map((item, index) => <Link key={item.to} to={item.to}>{labels[index]}</Link>)}<Link to="/contact">{local('Contact', 'Contact', 'اتصل بنا')}</Link></div>
        <div className="footer-col"><p className="footer-title">{local('Le cabinet', 'The firm', 'المكتب')}</p><span>{language === 'fr' ? site.hours : local('', 'Monday to Friday, by appointment', 'من الاثنين إلى الجمعة، بموعد مسبق')}</span>{site.address && <span>{site.address}</span>}{site.phone && <a href={`tel:${site.phone.replace(/\s/g, '')}`} dir="ltr">{site.phone}</a>}<a href={`mailto:${site.email}`} dir="ltr">{site.email}</a></div>
        <div className="footer-col footer-articles-col"><p className="footer-title">{local('Ressources', 'Resources', 'الموارد')}</p><Link to="/articles">{local('Articles & analyses', 'Articles & insights', 'المقالات والتحليلات')}</Link><Link to="/questions">{local('Questions fréquentes', 'Frequently asked questions', 'الأسئلة الشائعة')}</Link><Link to="/notre-approche">{local('Notre méthode', 'Our approach', 'منهجيتنا')}</Link></div>
      </div>
      <div className="container footer-legal"><span>© {new Date().getFullYear()} {local(`Cabinet de Maître ${site.name}. Tous droits réservés.`, `${site.name} Law Firm. All rights reserved.`, `مكتب الأستاذة ${lawyerName}. جميع الحقوق محفوظة.`)}</span><span>{local('Les contenus publiés sont informatifs et ne constituent pas une consultation juridique.', 'Published content is for information only and does not constitute legal advice.', 'المحتوى المنشور للإعلام فقط ولا يُعد استشارة قانونية.')}</span><div className="footer-legal-links"><Link to="/mentions-legales">{local('Mentions légales', 'Legal notice', 'الإشعارات القانونية')}</Link><Link to="/confidentialite">{local('Confidentialité', 'Privacy', 'الخصوصية')}</Link><a href="./?admin=1" className="footer-admin-link">{local('Espace du cabinet', 'Firm administration', 'إدارة المكتب')}</a></div></div>
    </footer>
  </div>;
}
