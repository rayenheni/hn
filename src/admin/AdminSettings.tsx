import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useContent, type SiteSettings } from '../store/ContentContext';
import { Confirm, Icon, ImageField, Modal, Toast } from './AdminUI';

export default function AdminSettings() {
  const { content, updateSite, exportData, importData, resetData } = useContent();
  const [draft, setDraft] = useState<SiteSettings>({ ...content.site });
  useEffect(() => setDraft({ ...content.site }), [content.site]);
  const [toast, setToast] = useState('');
  const [resetOpen, setResetOpen] = useState(false);
  const importRef = useRef<HTMLInputElement>(null);
  const patch = (fields: Partial<SiteSettings>) => setDraft(current => ({ ...current, ...fields }));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    updateSite(draft);
    setToast('Informations du cabinet enregistrées. Le site public est à jour.');
  };

  const handleImport = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importData(String(reader.result));
      setToast(ok ? 'Données importées avec succès.' : 'Fichier invalide. Vérifiez qu’il s’agit bien d’un export du site.');
      if (ok) window.setTimeout(() => window.location.reload(), 1200);
    };
    reader.readAsText(file);
  };

  return <div className="admin-page">
    <header className="admin-page-head"><div><span className="admin-eyebrow">Configuration</span><h1>Paramètres</h1><p>Identité, coordonnées, textes et photos du cabinet.</p></div><button className="admin-button primary" type="submit" form="site-settings-form"><Icon name="check" /> Enregistrer les modifications</button></header>
    <form id="site-settings-form" className="admin-settings-form" onSubmit={submit}>
      <div className="admin-settings-main">
        <section className="admin-settings-card"><div className="admin-settings-head"><span>01</span><div><h2>Identité du cabinet</h2><p>Ces informations remplacent le nom et la fonction dans tout le site.</p></div></div><div className="admin-form-grid two"><label className="admin-field"><span className="admin-label">Nom de l’avocate</span><input className="admin-input" value={draft.name} onChange={event => patch({ name: event.target.value })} /></label><label className="admin-field"><span className="admin-label">Fonction</span><input className="admin-input" value={draft.role} onChange={event => patch({ role: event.target.value })} /></label></div><label className="admin-field"><span className="admin-label">Phrase de présentation dans le pied de page</span><textarea className="admin-input" rows={2} value={draft.footerNote} onChange={event => patch({ footerNote: event.target.value })} /></label></section>

        <section className="admin-settings-card"><div className="admin-settings-head"><span>02</span><div><h2>Coordonnées</h2><p>Affichées sur la page contact, dans le pied de page et dans les e-mails préparés.</p></div></div><div className="admin-form-grid two"><label className="admin-field"><span className="admin-label">Adresse e-mail</span><input className="admin-input" type="email" value={draft.email} onChange={event => patch({ email: event.target.value })} required /></label><label className="admin-field"><span className="admin-label">Téléphone <small>facultatif</small></span><input className="admin-input" type="tel" value={draft.phone} onChange={event => patch({ phone: event.target.value })} placeholder="+216 …" /></label></div><label className="admin-field"><span className="admin-label">Adresse du cabinet <small>facultatif</small></span><input className="admin-input" value={draft.address} onChange={event => patch({ address: event.target.value })} placeholder="Rue, ville, pays" /></label><label className="admin-field"><span className="admin-label">Horaires & disponibilité</span><input className="admin-input" value={draft.hours} onChange={event => patch({ hours: event.target.value })} /></label></section>

        <section className="admin-settings-card"><div className="admin-settings-head"><span>03</span><div><h2>Textes de la page d’accueil</h2><p>Le contenu principal du site public.</p></div></div><label className="admin-field"><span className="admin-label">Sur-titre</span><input className="admin-input" value={draft.heroKicker} onChange={event => patch({ heroKicker: event.target.value })} /></label><div className="admin-form-grid two"><label className="admin-field"><span className="admin-label">Accroche — début</span><input className="admin-input" value={draft.heroScript} onChange={event => patch({ heroScript: event.target.value })} /></label><label className="admin-field"><span className="admin-label">Accroche — partie dorée</span><input className="admin-input" value={draft.heroScriptAccent} onChange={event => patch({ heroScriptAccent: event.target.value })} /></label></div><label className="admin-field"><span className="admin-label">Description d’introduction</span><textarea className="admin-input" rows={2} value={draft.heroDescription} onChange={event => patch({ heroDescription: event.target.value })} /></label><div className="admin-form-grid two"><label className="admin-field"><span className="admin-label">Titre — début</span><input className="admin-input" value={draft.aboutTitle} onChange={event => patch({ aboutTitle: event.target.value })} /></label><label className="admin-field"><span className="admin-label">Titre — partie dorée</span><input className="admin-input" value={draft.aboutTitleAccent} onChange={event => patch({ aboutTitleAccent: event.target.value })} /></label></div><label className="admin-field"><span className="admin-label">Phrase forte</span><input className="admin-input" value={draft.aboutLead} onChange={event => patch({ aboutLead: event.target.value })} /></label><label className="admin-field"><span className="admin-label">Présentation — premier paragraphe</span><textarea className="admin-input" rows={3} value={draft.aboutP1} onChange={event => patch({ aboutP1: event.target.value })} /></label><label className="admin-field"><span className="admin-label">Présentation — second paragraphe</span><textarea className="admin-input" rows={3} value={draft.aboutP2} onChange={event => patch({ aboutP2: event.target.value })} /></label><label className="admin-field"><span className="admin-label">Citation / signature — page cabinet</span><textarea className="admin-input" rows={2} value={draft.signature} onChange={event => patch({ signature: event.target.value })} /></label></section>

        <section className="admin-settings-card"><div className="admin-settings-head"><span>04</span><div><h2>Photographies</h2><p>Remplacez les visuels de démonstration par les photos réelles du cabinet.</p></div></div><ImageField label="Portrait de l’avocate" value={draft.portrait} onChange={value => patch({ portrait: value })} aspect="portrait" hint="Recommandé : portrait vertical, visage bien visible. Cette photo apparaît sur l’accueil, le cabinet et le contact." /><ImageField label="Photo au travail" value={draft.cabinetPhoto} onChange={value => patch({ cabinetPhoto: value })} hint="Utilisée sur la page Notre approche et la galerie du cabinet." /><ImageField label="Arrière-plan de la page d’accueil" value={draft.heroImage} onChange={value => patch({ heroImage: value })} hint="Image panoramique sombre, avec de l’espace à gauche pour le titre." /></section>
      </div>
      <aside className="admin-settings-aside">
        <div className="admin-aside-box"><h3>Aperçu du portrait</h3><div className="admin-profile-preview"><img src={draft.portrait || '/images/hanen-hero.jpg'} alt="Aperçu du portrait" /><div><strong>Maître {draft.name || 'Nom'}</strong><span>{draft.role || 'Avocate'}</span><small>{draft.email}</small></div></div></div>
        <div className="admin-aside-box"><h3>Données & sauvegarde</h3><p className="admin-aside-text">Les modifications sont stockées dans ce navigateur. Exportez un fichier pour conserver une sauvegarde.</p><button type="button" className="admin-button secondary wide" onClick={() => { exportData(); setToast('Sauvegarde exportée.'); }}><Icon name="download" /> Exporter les données</button><button type="button" className="admin-button secondary wide" onClick={() => importRef.current?.click()}><Icon name="upload" /> Importer une sauvegarde</button><input ref={importRef} hidden type="file" accept="application/json" onChange={event => { handleImport(event.target.files?.[0]); event.target.value = ''; }} /><button type="button" className="admin-button danger wide" onClick={() => setResetOpen(true)}>Réinitialiser le site</button></div>
        <div className="admin-aside-tip"><Icon name="eye" /><p>La démonstration enregistre les données localement. Une mise en production nécessite un hébergement, une authentification réelle et une base de données.</p></div>
      </aside>
    </form>
    {resetOpen && <Modal title="Réinitialiser toutes les données ?" onClose={() => setResetOpen(false)} size="small"><Confirm title="Retour aux contenus d’origine" text="Tous les textes, articles, messages et photos modifiés sur cet appareil seront supprimés. Pensez à exporter une sauvegarde avant de continuer." onConfirm={() => { resetData(); setResetOpen(false); setToast('Le site a été réinitialisé.'); window.setTimeout(() => window.location.reload(), 900); }} onCancel={() => setResetOpen(false)} /></Modal>}
    {toast && <Toast message={toast} onClose={() => setToast('')} />}
  </div>;
}
