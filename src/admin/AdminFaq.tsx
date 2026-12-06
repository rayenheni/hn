import { useEffect, useState, type FormEvent } from 'react';
import { useContent, type Faq } from '../store/ContentContext';
import { Confirm, EmptyState, Icon, Modal, Toast } from './AdminUI';

export default function AdminFaq() {
  const { content, saveFaqs } = useContent();
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [editing, setEditing] = useState<{ index: number; value: Faq } | null>(null);
  const [toDelete, setToDelete] = useState<number | null>(null);
  const [toast, setToast] = useState('');

  useEffect(() => { setFaqs(content.faqs); }, [content.faqs]);
  const persist = (next: Faq[], message: string) => { setFaqs(next); saveFaqs(next); setToast(message); };
  const move = (index: number, direction: number) => {
    const target = index + direction;
    if (target < 0 || target >= faqs.length) return;
    const next = [...faqs]; [next[index], next[target]] = [next[target], next[index]];
    persist(next, 'Ordre des questions mis à jour.');
  };

  return <div className="admin-page">
    <header className="admin-page-head"><div><span className="admin-eyebrow">Contenus du site</span><h1>Questions fréquentes</h1><p>Répondez aux questions pratiques avant le premier rendez-vous.</p></div><button className="admin-button primary" onClick={() => setEditing({ index: -1, value: { question: '', answer: '' } })}><Icon name="plus" /> Nouvelle question</button></header>
    <div className="admin-info-strip"><Icon name="question" /><p>Les questions sont affichées sur la page Questions, l’accueil et la page contact. La première est ouverte par défaut.</p></div>
    {faqs.length ? <div className="admin-faq-list">{faqs.map((faq, index) => <article className="admin-faq-card" key={`${faq.question}-${index}`}><div className="admin-faq-index">{String(index + 1).padStart(2, '0')}</div><div className="admin-faq-content"><h3>{faq.question}</h3><p>{faq.answer}</p></div><div className="admin-faq-actions"><button type="button" className="admin-icon-button" onClick={() => move(index, -1)} disabled={index === 0} aria-label="Monter">↑</button><button type="button" className="admin-icon-button" onClick={() => move(index, 1)} disabled={index === faqs.length - 1} aria-label="Descendre">↓</button><button type="button" className="admin-button secondary small" onClick={() => setEditing({ index, value: { ...faq } })}><Icon name="edit" width={14} height={14} /> Modifier</button><button type="button" className="admin-icon-button danger" onClick={() => setToDelete(index)} aria-label="Supprimer"><Icon name="trash" width={15} height={15} /></button></div></article>)}</div> : <EmptyState icon="question" title="Aucune question publiée" text="Ajoutez les questions que vos clients posent le plus souvent." action={<button className="admin-button primary" onClick={() => setEditing({ index: -1, value: { question: '', answer: '' } })}><Icon name="plus" /> Ajouter une question</button>} />}
    {editing && <FaqEditor value={editing.value} isNew={editing.index < 0} onClose={() => setEditing(null)} onSave={value => { const next = editing.index < 0 ? [...faqs, value] : faqs.map((faq, index) => index === editing.index ? value : faq); persist(next, editing.index < 0 ? 'Question ajoutée.' : 'Question mise à jour.'); setEditing(null); }} />}
    {toDelete !== null && <Modal title="Supprimer cette question ?" onClose={() => setToDelete(null)} size="small"><Confirm title={faqs[toDelete].question} text="Elle disparaîtra du site public." onConfirm={() => { persist(faqs.filter((_, index) => index !== toDelete), 'Question supprimée.'); setToDelete(null); }} onCancel={() => setToDelete(null)} /></Modal>}
    {toast && <Toast message={toast} onClose={() => setToast('')} />}
  </div>;
}

function FaqEditor({ value, isNew, onClose, onSave }: { value: Faq; isNew: boolean; onClose: () => void; onSave: (value: Faq) => void }) {
  const [draft, setDraft] = useState(value);
  const [error, setError] = useState('');
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.question.trim() || !draft.answer.trim()) { setError('La question et la réponse sont obligatoires.'); return; }
    onSave({ question: draft.question.trim(), answer: draft.answer.trim() });
  };
  return <Modal title={isNew ? 'Nouvelle question' : 'Modifier la question'} onClose={onClose}>
    <form className="admin-stack-form" onSubmit={submit}>
      <label className="admin-field"><span className="admin-label">Question *</span><input className="admin-input" value={draft.question} onChange={event => setDraft({ ...draft, question: event.target.value })} placeholder="Ex. Quels documents faut-il préparer ?" required /></label>
      <label className="admin-field"><span className="admin-label">Réponse *</span><textarea className="admin-input" rows={6} value={draft.answer} onChange={event => setDraft({ ...draft, answer: event.target.value })} placeholder="Une réponse claire, sans jargon inutile." required /></label>
      {error && <p className="admin-form-error">{error}</p>}
      <div className="admin-form-actions"><button className="admin-button primary" type="submit"><Icon name="check" /> Enregistrer</button><button className="admin-button secondary" type="button" onClick={onClose}>Annuler</button></div>
    </form>
  </Modal>;
}
