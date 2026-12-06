import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useContent } from '../store/ContentContext';
import { signOutAdmin } from './auth';
import { Icon } from './AdminUI';
import { ScaleMark } from '../components/UI';

const links = [
  { to: '/admin', label: 'Vue d’ensemble', icon: 'grid' as const, end: true },
  { to: '/admin/articles', label: 'Articles', icon: 'article' as const },
  { to: '/admin/expertises', label: 'Expertises', icon: 'scale' as const },
  { to: '/admin/faq', label: 'Questions fréquentes', icon: 'question' as const },
  { to: '/admin/contenus', label: 'Approche & parcours', icon: 'route' as const },
  { to: '/admin/messages', label: 'Messages', icon: 'mail' as const },
  { to: '/admin/parametres', label: 'Paramètres', icon: 'settings' as const },
];

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(new Date());
  const { content, messages } = useContent();
  const unread = messages.filter(message => !message.read).length;
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  const logout = () => {
    signOutAdmin();
    navigate('/admin/login', { replace: true });
  };

  return <div className="admin-shell">
    <aside className={`admin-sidebar ${open ? 'is-open' : ''}`}>
      <Link className="admin-brand" to="/admin"><ScaleMark /><span><strong>{content.site.name}</strong><small>ADMINISTRATION</small></span></Link>
      <div className="admin-nav-group"><span className="admin-nav-label">GESTION DU SITE</span>
        <nav>{links.map(link => <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => isActive ? 'active' : ''}><Icon name={link.icon} /><span>{link.label}</span>{link.to === '/admin/messages' && unread > 0 && <em>{unread}</em>}</NavLink>)}</nav>
      </div>
      <div className="admin-sidebar-footer">
        <div className="admin-site-card"><span className="admin-online-dot" /><div><strong>Site en ligne</strong><small>Les modifications sont visibles immédiatement.</small></div></div>
        <Link to="/" className="admin-view-site"><Icon name="eye" width={15} height={15} /> Voir le site public</Link>
        <button type="button" className="admin-logout" onClick={logout}>Se déconnecter <Icon name="arrow" width={15} height={15} /></button>
      </div>
    </aside>
    {open && <button className="admin-sidebar-scrim" type="button" aria-label="Fermer le menu" onClick={() => setOpen(false)} />}
    <div className="admin-main">
      <header className="admin-topbar">
        <button type="button" className="admin-menu-button" onClick={() => setOpen(true)} aria-label="Ouvrir le menu"><Icon name="menu" /></button>
        <div className="admin-breadcrumb"><span>Administration</span><i>/</i><strong>{location.pathname === '/admin' ? 'Vue d’ensemble' : links.find(link => link.to !== '/admin' && location.pathname.startsWith(link.to))?.label || 'Détail'}</strong></div>
        <div className="admin-top-actions"><Link to="/" className="admin-top-site">Voir le site <Icon name="arrow" width={14} height={14} /></Link><span className="admin-top-date">{now.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}</span><div className="admin-avatar">HS</div></div>
      </header>
      <main className="admin-content"><Outlet /></main>
      <footer className="admin-footer"><span>Cabinet Maître {content.site.name} · Espace de gestion</span><span>Données enregistrées sur cet appareil.</span></footer>
    </div>
  </div>;
}
