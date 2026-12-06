import { Link, useSearchParams } from 'react-router-dom';
import { Arrow, ContactForm, FaqList, Label } from '../components/UI';
import { useContent } from '../store/ContentContext';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const { content } = useContent();
  const { site } = content;
  const objet = searchParams.get('objet') || undefined;
  return <>
    <section className="contact-page">
      <div className="contact-page-glow" aria-hidden="true" />
      <div className="container">
        <div className="page-crumb page-crumb-light"><Link to="/">Accueil</Link><span>/</span><span>Contact</span></div>
        <div className="contact-page-grid">
          <div className="contact-page-copy reveal">
            <Label number="01">PRENDRE CONTACT</Label>
            <h1>Parlons de<br /><em>votre situation.</em></h1>
            <p className="contact-page-intro">Une question, un besoin de conseil ou une démarche à entreprendre ? Le cabinet vous écoute et vous aide à identifier les prochaines étapes, en toute confidentialité.</p>
            {objet && <p className="contact-objet">Votre demande concerne : <strong>{objet}</strong></p>}
            <div className="contact-info-list">
              <div><span>ÉCRIRE AU CABINET</span><a href={`mailto:${site.email}`}>{site.email} <Arrow diagonal /></a></div>
              {site.phone && <div><span>TÉLÉPHONE</span><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></div>}
              <div><span>RENDEZ-VOUS</span><p>{site.hours}</p></div>
              {site.address && <div><span>ADRESSE</span><p>{site.address}</p></div>}
              <div><span>CONFIDENTIALITÉ</span><p>Vos échanges sont protégés par le secret professionnel.</p></div>
            </div>
            <figure className="contact-mini-portrait"><img src={site.portrait} alt={`Maître ${site.name}, ${site.role.toLowerCase()}`} loading="lazy" /><figcaption>Maître {site.name}<br /><em>{site.role}</em></figcaption></figure>
          </div>
          <div className="contact-page-form reveal"><div className="contact-form-heading"><span>01</span><div><h2>Préparer votre message</h2><p>Quelques informations suffisent pour un premier échange.</p></div></div><ContactForm defaultDomain={objet} /></div>
        </div>
      </div>
    </section>

    <section className="practical section-pad"><div className="container"><div className="practical-head reveal"><Label number="02">INFORMATIONS PRATIQUES</Label><h2>Comment se déroule<br /><em>la prise de contact ?</em></h2></div><div className="practical-grid"><article className="reveal"><span>01</span><h3>Vous écrivez</h3><p>Présentez brièvement votre situation et votre demande. Évitez d’envoyer des pièces sensibles dans un premier courriel.</p></article><article className="reveal"><span>02</span><h3>Nous échangeons</h3><p>Le cabinet vous répond pour préciser votre demande et convenir, si nécessaire, d’un rendez-vous.</p></article><article className="reveal"><span>03</span><h3>Nous préparons</h3><p>Une liste de documents utiles vous est communiquée afin de rendre le premier échange le plus efficace possible.</p></article></div></div></section>

    <section className="questions-compact section-pad"><div className="container questions-grid"><div className="reveal"><Label number="03">AVANT DE NOUS ÉCRIRE</Label><h2>Les questions<br /><em>fréquentes.</em></h2><p className="questions-intro">Délais, documents, confidentialité : l’essentiel pour préparer votre démarche.</p></div><div className="reveal"><FaqList limit={4} items={content.faqs} /></div></div></section>

    <div className="contact-footnote"><div className="container"><span>Les informations transmises sont utilisées uniquement pour répondre à votre demande.</span><span>Vos échanges restent confidentiels et protégés par le secret professionnel.</span></div></div>
  </>;
}
