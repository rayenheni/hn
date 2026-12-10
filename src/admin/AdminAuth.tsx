import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { isAdminSignedIn } from './auth';
import { useContent } from '../store/ContentContext';

export function RequireAdmin({ children }: { children: React.ReactNode }) {
  const { refreshAdminContent } = useContent();
  const [state, setState] = useState<'loading' | 'ok' | 'denied'>('loading');
  useEffect(() => { if (import.meta.env.VITE_PREVIEW_MODE === 'true') return; isAdminSignedIn().then(async ok => { if (!ok) return setState('denied'); try { await refreshAdminContent(); setState('ok'); } catch { setState('denied'); } }); }, []);
  if (import.meta.env.VITE_PREVIEW_MODE === 'true') return <p>Administration désactivée dans cet aperçu.</p>;
  if (state === 'loading') return <p>Vérification de l’accès…</p>;
  if (state === 'denied') return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

export function AdminLogin() {
  if (import.meta.env.VITE_PREVIEW_MODE === 'true') return <p>Administration désactivée dans cet aperçu.</p>;
  return <div className="admin-login-panel"><div className="admin-login-box">
    <h1>Accès à l’administration</h1>
    <p>Connectez-vous avec votre compte autorisé par Cloudflare Access.</p>
    <a className="admin-button primary wide" href="/api/admin/session?login=1">Se connecter</a>
    <p>Après la connexion, revenez à <Link to="/admin">l’administration</Link>.</p>
    <Link to="/">Retour au site public</Link>
  </div></div>;
}
