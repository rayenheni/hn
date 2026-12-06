import { Link } from 'react-router-dom';
import { Arrow, CTABand, FaqList, Label, PageHero, SectionTop } from '../components/UI';
import { useContent } from '../store/ContentContext';

export default function Questions() {
  const { content } = useContent();
  return <>
    <PageHero number="01" label="QUESTIONS FRÉQUENTES" title={<>Avant de commencer,<br /><em>quelques réponses.</em></>} intro="Des réponses simples aux questions les plus courantes sur le premier rendez-vous, le suivi d’un dossier et la confidentialité." aside={<div className="hero-facts"><div><strong>6</strong><span>questions essentielles</span></div><div><strong>100%</strong><span>échanges confidentiels</span></div></div>} />

    <section className="questions-page section-pad"><div className="container questions-page-grid">
      <div className="reveal"><Label number="02">VOS QUESTIONS</Label><h2>Ce que vous<br /><em>devez savoir.</em></h2><p className="questions-intro">Vous ne trouvez pas votre question ? Écrivez au cabinet : chaque situation est particulière et mérite une réponse personnalisée.</p><Link className="button button-gold questions-button" to="/contact">Poser ma question <Arrow /></Link><div className="questions-aside-card"><span>À lire aussi</span><Link to="/articles">Nos articles juridiques <Arrow diagonal /></Link></div></div>
      <div className="reveal"><FaqList items={content.faqs} /></div>
    </div></section>

    <section className="disclaimer-section"><div className="container"><div className="disclaimer reveal"><span>Information importante</span><p>Les éléments présentés sur ce site sont donnés à titre d’information générale et ne constituent pas une consultation juridique. Ils ne remplacent pas l’examen personnalisé d’une situation par un avocat.</p></div></div></section>

    <section className="mini-contact section-pad"><div className="container"><SectionTop number="03" aside="Une démarche simple et confidentielle.">PASSER À L’ÉTAPE SUIVANTE</SectionTop><div className="mini-contact-grid"><div className="reveal"><h2>Votre question mérite<br /><em>une vraie réponse.</em></h2></div><div className="reveal"><p>Le premier échange permet de préciser votre demande, de vérifier les documents utiles et de vous expliquer les options envisageables.</p><Link className="underlined-link" to="/contact">Prendre rendez-vous avec le cabinet <Arrow diagonal /></Link></div></div></div></section>

    <CTABand title="Un premier échange," accent="en toute confidentialité." text="Vous pouvez écrire au cabinet dès maintenant. Votre message sera traité avec discrétion." />
  </>;
}
