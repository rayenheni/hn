import { useEffect, useState, type FormEvent } from 'react';
import { useContent, type Service } from '../store/ContentContext';
import { Confirm, EmptyState, Icon, Modal, Toast } from './AdminUI';

const blank = (): Service => ({ slug: '', title: '', short: '', description: '', topics: [] });

export default function AdminExpertises() {
  const { content, saveServices } = useContent();
  const [services, setServices] = useState<Service[]>([]);
  const [editing, setEditing] = useState<Service | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [toDelete, setToDelete] = useState<number | null>(null);
  const [toast, setToast] = useState('');

  useEffect(() => { setServices(content.services); }, [content.services]);

  const persist = (next: Service[], message: string) => { setServices(next); saveServices(next); setToast(message); };
  const move = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= services.length) return;
    const next = [...services];
    [next[index], next[target]] = [next[target], next[index]];
    persist(next, 'Ordre des expertises mis à jour.');
  };

  return <div className="admin-page">
    <header className="admin-page-head"><div><span className="admin-eyebrow">Contenus du site</span><h1>Domaines d’expertise</h1><p>Présentez les domaines d’intervention et les sujets traités par le cabinet.</p></div><button className="admin-button primary" type="button" onClick={() => { setEditing(blank()); setIsNew(true); }}><Icon name="plus" /> Nouveau domaine</button></header>
    <div className="admin-info-strip"><Icon name="scale" /><p>Ces domaines apparaissent sur la page d’accueil, la page Expertises et dans les listes de choix du formulaire de contact.</p></div>
    {services.length ? <div className="admin-service-grid">{services.map((service, index) => <article className="admin-service-card" key={service.slug}>
      <div className="admin-service-top"><span className="admin-service-number">0{index + 1}</span><span className="admin-reorder"><button type="button" disabled={index === 0} onClick={() => move(index, -1)} aria-label="Monter">↑</button><button type="button" disabled={index === services.length - 1} onClick={() => move(index, 1)} aria-label="Descendre">↓</button></span></div>
      <h2>{service.title}</h2><p className="admin-service-short">{service.short}</p><p className="admin-service-description">{service.description}</p>
      <div className="admin-tags">{service.topics.map(topic => <span key={topic}>{topic}</span>)}</div>
      <div className="admin-service-actions"><button className="admin-button secondary small" type="button" onClick={() => { setEditing({ ...service }); setIsNew(false); }}><Icon name="edit" width={14} height={14} /> Modifier</button><button className="admin-icon-button danger" type="button" onClick={() => setToDelete(index)} aria-label={`Supprimer ${service.title}`}><Icon name="trash" width={15} height={15} /></button></div>
    </article>)}</div> : <EmptyState icon="scale" title="Aucun domaine d’expertise" text="Ajoutez un premier domaine pour le rendre visible sur le site." action={<button className="admin-button primary" onClick={() => { setEditing(blank()); setIsNew(true); }}><Icon name="plus" /> Ajouter un domaine</button>} />}
    {editing && <ServiceEditor service={editing} isNew={isNew} onClose={() => setEditing(null)} onSave={service => {
      const next = isNew ? [...services, service] : services.map(item => item.slug === editing.slug ? service : item);
      persist(next, isNew ? 'Domaine d’expertise ajouté.' : 'Domaine d’expertise mis à jour.');
      setEditing(null);
    }} existingSlugs={services.map(item => item.slug)} />}
    {toDelete !== null && <Modal title="Supprimer ce domaine ?" onClose={() => setToDelete(null)} size="small"><Confirm title={services[toDelete].title} text="Le domaine sera retiré du site public et du formulaire de contact." onConfirm={() => { persist(services.filter((_, index) => index !== toDelete), 'Domaine supprimé.'); setToDelete(null); }} onCancel={() => setToDelete(null)} /></Modal>}
    {toast && <Toast message={toast} onClose={() => setToast('')} />}
  </div>;
}

function ServiceEditor({ service, isNew, onClose, onSave, existingSlugs }: { service: Service; isNew: boolean; onClose: () => void; onSave: (service: Service) => void; existingSlugs: string[] }) {
  const [draft, setDraft] = useState(service);
  const [topics, setTopics] = useState(service.topics.join('\n'));
  const [error, setError] = useState('');
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.title.trim() || !draft.short.trim() || !draft.description.trim()) { setError('Le titre, la description courte et la présentation sont obligatoires.'); return; }
    const slug = draft.slug || draft.title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (slug !== service.slug && existingSlugs.includes(slug)) { setError('Cette adresse est déjà utilisée. Modifiez le titre.'); return; }
    onSave({ ...draft, slug, title: draft.title.trim(), short: draft.short.trim(), description: draft.description.trim(), topics: topics.split('\n').map(topic => topic.trim()).filter(Boolean) });
  };
  return <Modal title={isNew ? 'Nouveau domaine d’expertise' : 'Modifier le domaine'} onClose={onClose}>
    <form className="admin-stack-form" onSubmit={submit}>
      <label className="admin-field"><span className="admin-label">Titre *</span><input className="admin-input" value={draft.title} onChange={event => setDraft({ ...draft, title: event.target.value })} placeholder="Ex. Droit de la famille" required /></label>
      <label className="admin-field"><span className="admin-label">Description courte *</span><input className="admin-input" value={draft.short} onChange={event => setDraft({ ...draft, short: event.target.value })} placeholder="Une phrase affichée sur l’accueil et les listes." required /></label>
      <label className="admin-field"><span className="admin-label">Présentation complète *</span><textarea className="admin-input" rows={5} value={draft.description} onChange={event => setDraft({ ...draft, description: event.target.value })} required /></label>
      <label className="admin-field"><span className="admin-label">Sujets abordés <small>une ligne par sujet</small></span><textarea className="admin-input" rows={4} value={topics} onChange={event => setTopics(event.target.value)} placeholder={'Divorce & séparation\nGarde & pension\nSuccessions'} /></label>
      <label className="admin-field"><span className="admin-label">Adresse de la section</span><input className="admin-input" value={draft.slug} onChange={event => setDraft({ ...draft, slug: event.target.value })} placeholder="generee-automatiquement" /><span className="admin-hint">Identifiant utilisé pour les liens directs vers cette expertise.</span></label>
      {error && <p className="admin-form-error">{error}</p>}
      <div className="admin-form-actions"><button className="admin-button primary" type="submit"><Icon name="check" /> Enregistrer</button><button className="admin-button secondary" type="button" onClick={onClose}>Annuler</button></div>
    </form>
  </Modal>;
}
