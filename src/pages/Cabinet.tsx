import { Link } from 'react-router-dom';
import { useContent } from '../store/ContentContext';
import { Arrow, CTABand, Label, PageHero, PortraitCard, SectionTop } from '../components/UI';

export default function Cabinet() {
  const { content } = useContent();
  const { site } = content;
  return <>
    <PageHero number="01" label="LE CABINET" title={<>Une avocate engagée,<br /><em>à vos côtés.</em></>} intro="Découvrez une pratique du droit fondée sur l’écoute, la rigueur et une relation de confiance durable." aside={<PortraitCard />} />

    <section className="profile section-pad"><div className="container">
      <SectionTop number="02" aside="Un accompagnement à taille humaine.">MAÎTRE {site.name.toUpperCase()}</SectionTop>
      <div className="profile-grid">
        <div className="profile-heading reveal"><Label number="—">{site.role.toUpperCase()}</Label><h2>Le droit au service<br /><em>des personnes.</em></h2><p className="profile-signature">{site.signature}</p></div>
        <div className="profile-text reveal">
          <p className="profile-first">{site.aboutP1}</p>
          <p>{site.aboutP2}</p>
          <p>L’objectif est simple : vous permettre de comprendre vos droits, d’identifier les options qui s’offrent à vous et de prendre des décisions éclairées, à chaque étape de votre dossier.</p>
          <div className="profile-points">{content.values.slice(0, 3).map(value => <div key={value.title}><strong>{value.title}</strong><span>{value.text}</span></div>)}</div>
          <Link className="underlined-link" to="/contact">Échanger avec le cabinet <Arrow diagonal /></Link>
        </div>
      </div>
      <div className="cabinet-gallery reveal">
        <figure className="gallery-large"><img src={site.cabinetPhoto} alt={`Maître ${site.name} au travail dans son cabinet`} loading="lazy" /><figcaption><span>Le cabinet</span> Un espace pensé pour l’échange et la confidentialité.</figcaption></figure>
        <figure className="gallery-small"><img src="/images/about-law.jpg" alt="Ouvrages et symbole de la justice" loading="lazy" /><figcaption>Rigueur & engagement</figcaption></figure>
      </div>
    </div></section>

    <section className="values section-pad"><div className="container"><SectionTop number="03" aside="Ce qui guide chaque dossier.">NOS ENGAGEMENTS</SectionTop><div className="values-grid">{content.values.map((value, index) => <article className="value-card reveal" key={value.title}><span className="value-number">0{index + 1}</span><h3>{value.title}</h3><p>{value.text}</p></article>)}</div></div></section>

    <section className="timeline section-pad"><div className="container"><SectionTop number="04" aside="Une pratique tournée vers demain.">LE PARCOURS</SectionTop><div className="timeline-list">{content.timeline.map(item => <div className="timeline-item reveal" key={item.title}><span className="timeline-period">{item.period}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></div>)}</div><p className="timeline-note">Les informations détaillées relatives au parcours et aux formations peuvent être communiquées sur demande.</p></div></section>

    <CTABand title="Faisons connaissance," accent="en toute confidentialité." text="Un premier échange vous permet de présenter votre situation et de comprendre comment le cabinet peut vous accompagner." />
  </>;
}
