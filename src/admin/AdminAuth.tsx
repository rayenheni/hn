import { useEffect, useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ADMIN_EMAIL, ADMIN_PASSWORD, isAdminSignedIn, signInAdmin } from './auth';
import { Icon } from './AdminUI';
import { ScaleMark } from '../components/UI';

export function RequireAdmin({ children }: { children: React.ReactNode }) {
  if (!isAdminSignedIn()) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

export function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [show, setShow] = useState(false);

  useEffect(() => {
    document.title = 'Connexion | Administration du cabinet';
  }, []);

  if (isAdminSignedIn()) return <Navigate to="/admin" replace />;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (signInAdmin(email, password)) navigate('/admin', { replace: true });
    else setError('Adresse ou mot de passe incorrect. Vérifiez les identifiants ci-dessous.');
  };

  const fillDemo = () => { setEmail(ADMIN_EMAIL); setPassword(ADMIN_PASSWORD); setError(''); };

  return <div className="admin-login">
    <div className="admin-login-visual">
      <div className="admin-login-image" />
      <div className="admin-login-overlay" />
      <Link className="admin-login-brand" to="/"><ScaleMark /><span><strong>Hanen Sayari</strong><small>ESPACE DU CABINET</small></span></Link>
      <div className="admin-login-quote"><span>ADMINISTRATION</span><blockquote>Publier, écrire,<br /><em>faire vivre le cabinet.</em></blockquote><p>Un espace unique pour gérer les contenus, les actualités et les demandes reçues.</p></div>
      <p className="admin-login-foot">Site du cabinet · Gestion des contenus</p>
    </div>
    <div className="admin-login-panel">
      <div className="admin-login-box">
        <div className="admin-login-mobile-brand"><ScaleMark /><strong>Hanen Sayari</strong></div>
        <span className="admin-eyebrow">Accès réservé</span>
        <h1>Bon retour.</h1>
        <p className="admin-login-intro">Connectez-vous pour administrer le site du cabinet.</p>
        <form onSubmit={submit}>
          <label className="admin-field"><span className="admin-label">Adresse e-mail</span><input className="admin-input" type="email" autoComplete="username" value={email} onChange={event => setEmail(event.target.value)} placeholder="vous@cabinet.tn" required /></label>
          <label className="admin-field"><span className="admin-label">Mot de passe</span><div className="admin-password"><input className="admin-input" type={show ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} placeholder="Votre mot de passe" required /><button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Masquer' : 'Afficher'}><Icon name="eye" /></button></div></label>
          {error && <p className="admin-form-error" role="alert">{error}</p>}
          <button className="admin-button primary wide" type="submit">Se connecter <Icon name="arrow" /></button>
        </form>
        <div className="admin-demo"><div><strong>Démonstration</strong><span>Identifiants à remplacer avant mise en production.</span></div><button type="button" onClick={fillDemo}>Remplir les identifiants</button><code>{ADMIN_EMAIL}</code><code>{ADMIN_PASSWORD}</code></div>
        <Link className="admin-back-link" to="/">← Retour au site public</Link>
      </div>
    </div>
  </div>;
}
