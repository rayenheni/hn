import { Link } from 'react-router-dom';
import { useContent } from '../store/ContentContext';
import { Icon } from './AdminUI';

export default function AdminDashboard() {
  const { content, messages } = useContent();
  const articles = content.articles;
  const published = articles.filter(article => article.status !== 'draft').length;
  const drafts = articles.length - published;
  const unread = messages.filter(message => !message.read).length;
  const recent = [...messages].slice(0, 3);
  const recentArticles = [...articles].slice(0, 4);
  const date = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());

  return <div className="admin-page">
    <header className="admin-page-head"><div><span className="admin-eyebrow">{date}</span><h1>Vue d’ensemble</h1><p>Le contenu du site et les demandes reçues, en un regard.</p></div><Link className="admin-button primary" to="/admin/articles?new=1"><Icon name="plus" /> Nouvel article</Link></header>

    <div className="admin-welcome">
      <div><span>BONJOUR, MAÎTRE {content.site.name.toUpperCase()}</span><h2>Votre cabinet,<br /><em>à jour.</em></h2><p>Publiez vos analyses, ajustez les informations du cabinet et répondez aux demandes reçues depuis le site.</p><div className="admin-welcome-actions"><Link className="admin-button light" to="/admin/articles">Gérer les articles <Icon name="arrow" /></Link><Link className="admin-text-link" to="/admin/parametres">Modifier les coordonnées</Link></div></div>
      <div className="admin-welcome-mark"><Icon name="scale" width={92} height={92} /><span>CONSEIL · DÉFENSE</span></div>
    </div>

    <div className="admin-stats">
      <Link to="/admin/articles" className="admin-stat"><span className="admin-stat-icon"><Icon name="article" /></span><div><strong>{published.toString().padStart(2, '0')}</strong><span>Articles publiés</span></div><small>{drafts} brouillon{drafts > 1 ? 's' : ''}</small></Link>
      <Link to="/admin/messages" className="admin-stat"><span className="admin-stat-icon"><Icon name="mail" /></span><div><strong>{messages.length.toString().padStart(2, '0')}</strong><span>Messages reçus</span></div><small className={unread ? 'accent' : ''}>{unread} non lu{unread > 1 ? 's' : ''}</small></Link>
      <Link to="/admin/expertises" className="admin-stat"><span className="admin-stat-icon"><Icon name="scale" /></span><div><strong>{content.services.length.toString().padStart(2, '0')}</strong><span>Domaines d’expertise</span></div><small>Sur le site</small></Link>
      <Link to="/admin/faq" className="admin-stat"><span className="admin-stat-icon"><Icon name="question" /></span><div><strong>{content.faqs.length.toString().padStart(2, '0')}</strong><span>Questions publiées</span></div><small>Informations pratiques</small></Link>
    </div>

    <div className="admin-dash-grid">
      <section className="admin-card">
        <div className="admin-card-head"><div><h2>Derniers articles</h2><p>Les contenus récemment modifiés.</p></div><Link to="/admin/articles">Tout voir <Icon name="arrow" width={14} height={14} /></Link></div>
        {recentArticles.length ? <div className="admin-mini-list">{recentArticles.map(article => <div className="admin-mini-article" key={article.slug}><div className="admin-mini-thumb">{article.cover ? <img src={article.cover} alt="" /> : <Icon name="article" />}</div><div><strong>{article.title}</strong><span>{article.category} · {article.date}</span></div><span className={`admin-badge ${article.status === 'draft' ? 'draft' : 'published'}`}>{article.status === 'draft' ? 'Brouillon' : 'Publié'}</span></div>)}</div> : <div className="admin-empty small">Aucun article pour le moment.</div>}
        <Link className="admin-card-footer-link" to="/admin/articles?new=1"><Icon name="plus" width={15} height={15} /> Rédiger un nouvel article</Link>
      </section>

      <section className="admin-card">
        <div className="admin-card-head"><div><h2>Demandes récentes</h2><p>Les messages envoyés depuis le formulaire.</p></div><Link to="/admin/messages">Boîte de réception <Icon name="arrow" width={14} height={14} /></Link></div>
        {recent.length ? <div className="admin-message-mini-list">{recent.map(message => <Link to="/admin/messages" className={`admin-message-mini ${!message.read ? 'unread' : ''}`} key={message.id}><span className="admin-message-avatar">{message.name.slice(0, 1).toUpperCase()}</span><div><strong>{message.name}</strong><span>{message.domain} · {new Date(message.createdAt).toLocaleDateString('fr-FR')}</span><p>{message.message}</p></div>{!message.read && <i />}</Link>)}</div> : <div className="admin-empty small"><Icon name="mail" /><p>Aucun message reçu pour l’instant.</p><small>Les demandes envoyées depuis le site apparaîtront ici.</small></div>}
      </section>
    </div>

    <div className="admin-quick-grid">
      <Link to="/admin/parametres" className="admin-quick"><Icon name="settings" /><div><strong>Informations du cabinet</strong><span>Coordonnées, textes et photos</span></div><Icon name="arrow" /></Link>
      <Link to="/admin/contenus" className="admin-quick"><Icon name="route" /><div><strong>Méthode & parcours</strong><span>Étapes, engagements et repères</span></div><Icon name="arrow" /></Link>
      <Link to="/admin/articles" className="admin-quick"><Icon name="download" /><div><strong>Sauvegarder le site</strong><span>Export depuis les paramètres</span></div><Icon name="arrow" /></Link>
    </div>

    <div className="admin-notice"><Icon name="eye" /><div><strong>Environnement de démonstration</strong><p>Les contenus et messages sont stockés dans le navigateur de cet appareil. Pour une mise en production, connectez un service d’authentification et une base de données ou un CMS. Pensez à exporter régulièrement vos données depuis les paramètres.</p></div></div>
  </div>;
}
