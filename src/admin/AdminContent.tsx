import { useState, type FormEvent } from 'react';
import { useContent, type Step, type Value, type TimelineItem } from '../store/ContentContext';
import { Confirm, Icon, Modal, Toast } from './AdminUI';

type Kind = 'steps' | 'values' | 'timeline';
type Entry = Step | Value | TimelineItem;
const config = {
  steps: { title: 'Étapes de la méthode', eyebrow: 'Approche', text: 'Les étapes affichées sur la page Notre approche et la page Expertises.' },
  values: { title: 'Engagements', eyebrow: 'Approche', text: 'Les engagements du cabinet, affichés sur l’accueil et la page du cabinet.' },
  timeline: { title: 'Parcours', eyebrow: 'Le cabinet', text: 'Les repères de parcours affichés sur la page Le cabinet.' },
};

export default function AdminContent() {
  const { content, saveSteps, saveValues, saveTimeline } = useContent();
  const [tab, setTab] = useState<Kind>('steps');
  const [editing, setEditing] = useState<{ index: number; entry: Entry } | null>(null);
  const [toDelete, setToDelete] = useState<number | null>(null);
  const [toast, setToast] = useState('');
  const entries: Entry[] = tab === 'steps' ? content.steps : tab === 'values' ? content.values : content.timeline;
  const save = (next: Entry[]) => {
    if (tab === 'steps') saveSteps(next as Step[]);
    else if (tab === 'values') saveValues(next as Value[]);
    else saveTimeline(next as TimelineItem[]);
  };
  const persist = (next: Entry[], message: string) => { save(next); setToast(message); };
  const blank = (): Entry => tab === 'steps' ? { title: '', text: '', detail: '' } : tab === 'values' ? { title: '', text: '' } : { period: '', title: '', text: '' };
  const move = (index: number, direction: number) => {
    const target = index + direction;
    if (target < 0 || target >= entries.length) return;
    const next = [...entries]; [next[index], next[target]] = [next[target], next[index]];
    persist(next, 'Ordre mis à jour.');
  };

  return <div className="admin-page">
    <header className="admin-page-head"><div><span className="admin-eyebrow">Contenus du site</span><h1>Approche & parcours</h1><p>Structurez la méthode, les engagements et les repères du cabinet.</p></div><button className="admin-button primary" onClick={() => setEditing({ index: -1, entry: blank() })}><Icon name="plus" /> Ajouter</button></header>
    <div className="admin-content-tabs">{(Object.keys(config) as Kind[]).map(key => <button type="button" key={key} className={tab === key ? 'active' : ''} onClick={() => setTab(key)}>{config[key].title}<span>{key === 'steps' ? content.steps.length : key === 'values' ? content.values.length : content.timeline.length}</span></button>)}</div>
    <div className="admin-info-strip"><Icon name="route" /><p>{config[tab].text}</p></div>
    <div className="admin-entry-list">{entries.map((entry, index) => <article className="admin-entry-card" key={index}>
      <span className="admin-entry-number">{String(index + 1).padStart(2, '0')}</span>
      <div className="admin-entry-main">
        {'period' in entry && <span className="admin-badge period">{entry.period || 'Période à renseigner'}</span>}
        <h3>{entry.title || 'Sans titre'}</h3>
        <p>{entry.text}</p>
        {'detail' in entry && entry.detail && <p className="admin-entry-detail">{entry.detail}</p>}
      </div>
      <div className="admin-entry-actions"><button type="button" className="admin-icon-button" onClick={() => move(index, -1)} disabled={index === 0} aria-label="Monter">↑</button><button type="button" className="admin-icon-button" onClick={() => move(index, 1)} disabled={index === entries.length - 1} aria-label="Descendre">↓</button><button type="button" className="admin-button secondary small" onClick={() => setEditing({ index, entry: { ...entry } })}><Icon name="edit" width={14} height={14} /> Modifier</button><button type="button" className="admin-icon-button danger" onClick={() => setToDelete(index)} aria-label="Supprimer"><Icon name="trash" width={15} height={15} /></button></div>
    </article>)}</div>
    {editing && <EntryEditor kind={tab} entry={editing.entry} isNew={editing.index < 0} onClose={() => setEditing(null)} onSave={entry => { const next = editing.index < 0 ? [...entries, entry] : entries.map((item, index) => index === editing.index ? entry : item); persist(next, editing.index < 0 ? 'Contenu ajouté.' : 'Contenu mis à jour.'); setEditing(null); }} />}
    {toDelete !== null && <Modal title="Supprimer ce contenu ?" onClose={() => setToDelete(null)} size="small"><Confirm title={entries[toDelete].title || 'Ce contenu'} text="Il disparaîtra du site public." onConfirm={() => { persist(entries.filter((_, index) => index !== toDelete), 'Contenu supprimé.'); setToDelete(null); }} onCancel={() => setToDelete(null)} /></Modal>}
    {toast && <Toast message={toast} onClose={() => setToast('')} />}
  </div>;
}

function EntryEditor({ kind, entry, isNew, onClose, onSave }: { kind: Kind; entry: Entry; isNew: boolean; onClose: () => void; onSave: (entry: Entry) => void }) {
  const [draft, setDraft] = useState<Entry>(entry);
  const [error, setError] = useState('');
  const load = (field: string) => String((draft as unknown as Record<string, unknown>)[field] || '');
  const set = (field: string, value: string) => setDraft({ ...draft, [field]: value } as Entry);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!load('title').trim() || !load('text').trim()) { setError('Le titre et le texte sont obligatoires.'); return; }
    onSave(draft);
  };
  const title = kind === 'steps' ? 'étape' : kind === 'values' ? 'engagement' : 'repère de parcours';
  return <Modal title={isNew ? `Nouvel ${title}` : `Modifier ${title}`} onClose={onClose}>
    <form className="admin-stack-form" onSubmit={submit}>
      {kind === 'timeline' && <label className="admin-field"><span className="admin-label">Période</span><input className="admin-input" value={load('period')} onChange={event => set('period', event.target.value)} placeholder="Ex. Aujourd’hui" /></label>}
      <label className="admin-field"><span className="admin-label">Titre *</span><input className="admin-input" value={load('title')} onChange={event => set('title', event.target.value)} required /></label>
      <label className="admin-field"><span className="admin-label">{kind === 'timeline' ? 'Présentation' : 'Texte court'} *</span><textarea className="admin-input" rows={4} value={load('text')} onChange={event => set('text', event.target.value)} required /></label>
      {kind === 'steps' && <label className="admin-field"><span className="admin-label">Détail <small>page Notre approche</small></span><textarea className="admin-input" rows={5} value={load('detail')} onChange={event => set('detail', event.target.value)} /></label>}
      {error && <p className="admin-form-error">{error}</p>}
      <div className="admin-form-actions"><button className="admin-button primary" type="submit"><Icon name="check" /> Enregistrer</button><button className="admin-button secondary" type="button" onClick={onClose}>Annuler</button></div>
    </form>
  </Modal>;
}
