import { Link } from 'react-router-dom';
import { useContent } from '../store/ContentContext';
import { Arrow, Label } from '../components/UI';

export function Mentions() {
  const { content } = useContent();
  const { site } = content;
  return <LegalLayout label="MENTIONS LÉGALES" title={<>Informations<br /><em>légales.</em></>}>
    <h2>Éditeur du site</h2>
    <p>Ce site est édité par le cabinet de Maître {site.name}, {site.role.toLowerCase()}. Adresse électronique : <a href={`mailto:${site.email}`}>{site.email}</a>{site.phone ? <> · Téléphone : {site.phone}</> : null}. {site.address && <>Adresse professionnelle : {site.address}.</>}</p>
    <h2>Activité</h2>
    <p>Le site présente l’activité du cabinet et publie des contenus d’information juridique. Les informations diffusées ne constituent pas une consultation juridique et ne créent pas de relation avocat-client.</p>
    <h2>Propriété intellectuelle</h2>
    <p>Les textes, photographies, éléments graphiques et la structure du site sont protégés. Toute reproduction, représentation ou diffusion, totale ou partielle, sans autorisation écrite préalable est interdite, sauf exceptions prévues par la loi.</p>
    <h2>Responsabilité</h2>
    <p>Le cabinet s’efforce de maintenir des informations exactes et à jour, sans pouvoir garantir l’absence d’erreur. Les liens et contenus externes relèvent de la responsabilité de leurs éditeurs.</p>
    <h2>Hébergement</h2>
    <p>Les informations relatives à l’hébergeur, aux assurances professionnelles et aux mentions imposées par les règles de la profession devront être complétées avant la mise en ligne du site.</p>
    <div className="legal-note"><Label number="!">À COMPLÉTER AVANT PUBLICATION</Label><p>Cette page est un modèle. Faites-la valider et complétez-la avec les informations réelles du cabinet, notamment son adresse, son barreau et les mentions d’assurance obligatoires.</p></div>
  </LegalLayout>;
}

export function Confidentialite() {
  const { content } = useContent();
  return <LegalLayout label="CONFIDENTIALITÉ" title={<>Vos données,<br /><em>votre confiance.</em></>}>
    <h2>Quelles données sont collectées ?</h2>
    <p>Le formulaire de contact permet de renseigner un nom, une adresse électronique, un numéro de téléphone facultatif, la nature de la demande et un message. Ces informations sont destinées exclusivement à répondre à votre demande.</p>
    <h2>Comment sont-elles utilisées ?</h2>
    <p>Les données servent à comprendre votre demande, vous répondre et, le cas échéant, organiser un premier rendez-vous. Elles ne sont pas vendues ni utilisées à des fins de prospection commerciale.</p>
    <h2>Stockage sur cet appareil</h2>
    <p>Dans cette version de démonstration, les messages envoyés depuis le formulaire sont enregistrés dans le stockage local de votre navigateur et dans l’espace d’administration du site. Ils ne sont pas transmis à un serveur extérieur par le site lui-même. Pour supprimer ces données, utilisez la fonction de réinitialisation dans l’espace d’administration ou effacez les données du site dans votre navigateur.</p>
    <h2>Confidentialité professionnelle</h2>
    <p>Les échanges entre un client et son avocat sont protégés par le secret professionnel. Les informations transmises dans le cadre de cette relation sont traitées avec la discrétion requise. Ce site ne doit pas être utilisé pour transmettre des documents sensibles sans échange préalable avec le cabinet.</p>
    <h2>Vos droits</h2>
    <p>Vous pouvez demander l’accès, la rectification ou la suppression des informations vous concernant en écrivant à <a href={`mailto:${content.site.email}`}>{content.site.email}</a>. Pour toute question relative à cette politique, contactez le cabinet.</p>
    <div className="legal-note"><Label number="!">À COMPLÉTER AVANT PUBLICATION</Label><p>Ce texte doit être adapté au traitement réellement mis en place et aux obligations applicables dans votre pays. Il ne remplace pas une analyse juridique.</p></div>
  </LegalLayout>;
}

function LegalLayout({ label, title, children }: { label: string; title: React.ReactNode; children: React.ReactNode }) {
  return <>
    <section className="page-hero legal-hero"><div className="page-hero-glow" /><div className="container"><div className="page-crumb"><Link to="/">Accueil</Link><span>/</span><span>{label}</span></div><div className="legal-heading"><Label number="01">{label}</Label><h1>{title}</h1><p>Une information transparente sur l’édition du site et le traitement de vos données.</p></div><div className="page-hero-rule" /></div></section>
    <section className="legal-page section-pad"><div className="container legal-layout"><aside><Link to="/mentions-legales" className={label === 'MENTIONS LÉGALES' ? 'active' : ''}>Mentions légales</Link><Link to="/confidentialite" className={label === 'CONFIDENTIALITÉ' ? 'active' : ''}>Politique de confidentialité</Link><Link to="/contact">Contact</Link></aside><article className="legal-content">{children}<p className="legal-updated">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}.</p><Link className="underlined-link" to="/contact">Une question ? Contacter le cabinet <Arrow diagonal /></Link></article></div></section>
  </>;
}
