import { Link } from 'react-router-dom';
import { useContent } from '../store/ContentContext';
import { Arrow, ArticleCard, ContactForm, FaqList, Label, SectionTop } from '../components/UI';

export default function Home() {
  const { content } = useContent();
  const { site } = content;
  const featured = content.articles.filter(article => article.status !== 'draft').slice(0, 3);
  return <>
    <section className="hero" id="accueil" aria-labelledby="hero-title">
      <div className="hero-image" style={{ backgroundImage: `url('${site.heroImage}')` }} /><div className="hero-shade" />
      <div className="hero-content container">
        <p className="hero-kicker entrance"><span className="gold-line" /> {site.heroKicker.toUpperCase()}</p>
        <h1 id="hero-title" className="hero-title entrance">Maître<br /><span>{site.name}</span></h1>
        <p className="hero-script entrance">{site.heroScript} <em>{site.heroScriptAccent}</em></p>
        <p className="hero-description entrance">{site.heroDescription}</p>
        <div className="hero-actions entrance"><Link className="button button-gold" to="/contact">Prendre rendez-vous <Arrow /></Link><Link className="text-link" to="/le-cabinet">Découvrir le cabinet <Arrow diagonal /></Link></div>
      </div>
      <a className="scroll-cue" href="#cabinet" aria-label="Découvrir le cabinet" onClick={event => { event.preventDefault(); document.getElementById('cabinet')?.scrollIntoView({ behavior: 'smooth' }); }}><span>FAIRE DÉFILER</span><span className="scroll-line" /></a><div className="hero-bottom-rule" />
    </section>

    <section className="about section-pad" id="cabinet"><div className="container">
      <SectionTop number="01" aside="Une conviction, un engagement.">LE CABINET</SectionTop>
      <div className="about-grid"><div className="about-heading reveal"><h2>{site.aboutTitle}<br /><em>{site.aboutTitleAccent}</em></h2><p className="about-lead">{site.aboutLead}</p></div><div className="about-body reveal"><p>{site.aboutP1}</p><p>{site.aboutP2}</p><Link className="underlined-link" to="/le-cabinet">Découvrir le cabinet <Arrow diagonal /></Link></div></div>
      <div className="about-media reveal">
        <div className="about-feature"><img src={site.portrait} alt={`Maître ${site.name}, ${site.role.toLowerCase()}`} loading="lazy" /><span>Maître {site.name} — dans l’attention portée à chaque dossier.</span></div>
      </div>
    </div></section>

    <section className="expertise section-pad" id="expertises"><div className="container"><SectionTop number="02" aside="Une expertise au service de vos droits.">DOMAINES D’INTERVENTION</SectionTop><div className="expertise-intro reveal"><h2>À chaque situation,<br /><em>une réponse adaptée.</em></h2><p>Conseiller, accompagner et défendre : une pratique du droit tournée vers des solutions concrètes.</p></div><div className="service-list">{content.services.map((service, index) => <div className="service-item reveal" key={service.slug}><Link className="service-button home-service-link" to={`/expertises#${service.slug}`}><span className="service-number">0{index + 1}</span><span className="service-title">{service.title}</span><span className="service-arrow"><Arrow diagonal /></span></Link><div className="service-inline-short"><p>{service.short}</p></div></div>)}</div><div className="expertise-more"><Link className="button button-outline-gold" to="/expertises">Toutes nos expertises <Arrow /></Link></div></div></section>

    <section className="approach section-pad" id="approche"><div className="container"><SectionTop number="03" aside="Une relation de confiance avant tout.">NOTRE APPROCHE</SectionTop><div className="approach-header reveal"><h2>À vos côtés,<br /><em>à chaque étape.</em></h2><p>Une méthode simple et attentive pour vous permettre de comprendre vos options et de prendre les bonnes décisions.</p></div><div className="steps">{content.steps.slice(0, 3).map((step, index) => <div className="step reveal" key={step.title}><span className="step-number">0{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></div>)}</div><div className="approach-more reveal"><Link className="underlined-link" to="/notre-approche">Comprendre notre méthode <Arrow diagonal /></Link></div></div></section>

    <section className="journal section-pad" id="articles"><div className="container"><SectionTop number="04" aside="Des repères pour mieux comprendre.">L’ÉCRITOIRE</SectionTop><div className="journal-heading reveal"><h2>Comprendre<br /><em>pour mieux décider.</em></h2><div><p>Des articles clairs sur les questions juridiques qui traversent la vie des personnes et des entreprises.</p><Link className="underlined-link" to="/articles">Tous les articles <Arrow diagonal /></Link></div></div><div className="article-grid">{featured.map(article => <div className="reveal" key={article.slug}><ArticleCard article={article} /></div>)}</div></div></section>

    <section className="questions section-pad" id="questions"><div className="container questions-grid"><div className="reveal"><Label number="05">QUESTIONS FRÉQUENTES</Label><h2>Vos questions,<br /><em>nos réponses.</em></h2><p className="questions-intro">Quelques repères pour aborder votre démarche en toute confiance.</p><Link className="underlined-link questions-link" to="/questions">Toutes les questions <Arrow diagonal /></Link></div><div className="reveal"><FaqList limit={3} items={content.faqs} /></div></div></section>

    <section className="contact section-pad" id="contact"><div className="container contact-grid"><div className="contact-copy reveal"><Label number="06">PRENDRE CONTACT</Label><h2>Parlons de<br /><em>votre situation.</em></h2><p>Une question, un besoin de conseil ou une démarche à entreprendre ? Écrivez au cabinet pour initier un premier échange confidentiel.</p><Link className="contact-email" to="/contact">Accéder à la page contact <Arrow diagonal /></Link></div><div className="reveal"><ContactForm /></div></div></section>
  </>;
}
