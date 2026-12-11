import { Link } from 'react-router-dom';
import { Arrow, Label } from '../components/UI';

export default function NotFound() {
  return <section className="not-found"><div className="container"><Label number="404">PAGE INTROUVABLE</Label><h1>Le droit a ses chemins,<br /><em>pas celui-ci.</em></h1><p>La page recherchée n’existe pas ou a été déplacée. Revenez à l’accueil ou poursuivez votre lecture dans le journal du cabinet.</p><div className="not-found-actions"><Link className="button button-gold" to="/">Retour à l’accueil <Arrow /></Link><Link className="text-link" to="/articles">Consulter les articles <Arrow diagonal /></Link></div></div></section>;
}
