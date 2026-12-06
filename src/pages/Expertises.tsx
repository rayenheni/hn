import { Link } from 'react-router-dom';
import { Arrow, CTABand, Label, PageHero, SectionTop } from '../components/UI';
import { useContent } from '../store/ContentContext';

const images = ['/images/articles/legal-office.jpg', '/images/articles/law-book.jpg', '/images/articles/courthouse.jpg', '/images/articles/justice-scales.jpg'];

export default function Expertises() {
  const { content } = useContent();
  const { services, steps } = content;
  return <>
    <PageHero number="01" label="EXPERTISES" title={<>Une expertise claire,<br /><em>un accompagnement sur mesure.</em></>} intro="Le cabinet intervient en conseil comme en contentieux, auprès des particuliers et des entreprises, avec une même exigence : comprendre avant d’agir." aside={<div className="hero-facts"><div><strong>Conseil</strong><span>Anticiper et sécuriser</span></div><div><strong>Négociation</strong><span>Trouver un accord</span></div><div><strong>Défense</strong><span>Faire valoir vos droits</span></div></div>} />

    <section className="domains section-pad"><div className="container">
      <SectionTop number="02" aside="Quatre champs d’intervention complémentaires.">DOMAINES D’INTERVENTION</SectionTop>
      <div className="domain-list">
        {services.map((service, index) => <article className={`domain-row reveal ${index % 2 ? 'domain-row-reverse' : ''}`} key={service.slug} id={service.slug}>
          <div className="domain-image"><img src={images[index]} alt={service.title} loading="lazy" /><span className="domain-number">0{index + 1}</span></div>
          <div className="domain-content">
            <Label number={`0${index + 1}`}>EXPERTISE</Label>
            <h2>{service.title}</h2>
            <p className="domain-description">{service.description}</p>
            <div className="domain-topics">{service.topics.map(topic => <span key={topic}>{topic}</span>)}</div>
            <Link className="underlined-link" to={`/contact?objet=${encodeURIComponent(service.title)}`}>Parler de ma situation <Arrow diagonal /></Link>
          </div>
        </article>)}
      </div>
    </div></section>

    <section className="approach-quick section-pad"><div className="container"><SectionTop number="03" aside="Une méthode lisible, dès le premier échange.">COMMENT NOUS TRAVAILLONS</SectionTop><div className="steps quick-steps">{steps.slice(0, 3).map((step, index) => <div className="step reveal" key={step.title}><span className="step-number">0{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></div>)}</div><div className="quick-link reveal"><Link className="underlined-link" to="/notre-approche">Découvrir notre approche en détail <Arrow diagonal /></Link></div></div></section>

    <CTABand title="Comment le cabinet peut-il" accent="vous aider ?" text="Décrivez brièvement votre situation : le cabinet vous répondra pour préciser la suite et fixer, si nécessaire, un rendez-vous." />
  </>;
}
