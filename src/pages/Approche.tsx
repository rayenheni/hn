import { Link } from 'react-router-dom';
import { Arrow, CTABand, Label, PageHero, SectionTop } from '../components/UI';
import { useContent } from '../store/ContentContext';

export default function Approche() {
  const { content } = useContent();
  const { steps, values, site } = content;
  return <>
    <PageHero number="01" label="NOTRE APPROCHE" title={<>La clarté d’une méthode,<br /><em>la proximité en plus.</em></>} intro="Un accompagnement structuré ne complique pas le droit : il vous donne des repères. Voici comment le cabinet travaille avec vous, étape après étape." aside={<blockquote className="hero-quote">« Une décision juridique ne peut se prendre qu’en confiance. Cette confiance se construit par l’écoute et par des explications claires. »<cite>Maître {site.name}</cite></blockquote>} />

    <section className="method section-pad"><div className="container">
      <SectionTop number="02" aside="Quatre temps pour avancer sereinement.">LA MÉTHODE</SectionTop>
      <div className="method-list">
        {steps.map((step, index) => <article className="method-item reveal" key={step.title}>
          <div className="method-marker"><span>0{index + 1}</span><div className="method-line" /></div>
          <div className="method-body"><h2>{step.title}</h2><p className="method-lead">{step.text}</p><p>{step.detail}</p></div>
        </article>)}
      </div>
    </div></section>

    <section className="promises section-pad"><div className="container">
      <div className="promises-intro reveal"><Label number="03">NOS ENGAGEMENTS</Label><h2>Ce que vous pouvez<br /><em>attendre du cabinet.</em></h2><p>Une relation fondée sur des engagements concrets, à chaque étape de votre dossier.</p></div>
      <div className="promise-grid">{values.map((value, index) => <div className="promise-card reveal" key={value.title}><span>0{index + 1}</span><h3>{value.title}</h3><p>{value.text}</p></div>)}</div>
    </div></section>

    <section className="approach-photo-band"><div className="container"><div className="approach-photo-grid reveal"><figure><img src={site.cabinetPhoto} alt={`Maître ${site.name} étudiant un dossier juridique`} loading="lazy" /><figcaption>Un suivi attentif, de la première rencontre à la résolution de votre dossier.</figcaption></figure><div><Label number="04">UN CADRE DE CONFIANCE</Label><h2>Votre dossier reste<br /><em>votre histoire.</em></h2><p>Les informations que vous partagez sont protégées par le secret professionnel. Vous pouvez vous exprimer librement, poser toutes vos questions et avancer à votre rythme.</p><Link className="underlined-link" to="/questions">Consulter les questions fréquentes <Arrow diagonal /></Link></div></div></div></section>

    <CTABand title="Prêt à parler de" accent="votre situation ?" text="Un premier rendez-vous permet de clarifier vos besoins et de définir, ensemble, les prochaines étapes." />
  </>;
}
