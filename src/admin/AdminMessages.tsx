import { useMemo, useState } from 'react';
import { useContent, type Message } from '../store/ContentContext';
import { Confirm, EmptyState, Icon, Modal, Toast } from './AdminUI';

export default function AdminMessages() {
  const { messages, markMessage, deleteMessage } = useContent();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [toDelete, setToDelete] = useState<Message | null>(null);
  const [toast, setToast] = useState('');
  const selected = messages.find(message => message.id === selectedId) || null;
  const unread = messages.filter(message => !message.read).length;

  const filtered = useMemo(() => messages.filter(message => {
    const matchesFilter = filter === 'all' || (filter === 'unread' ? !message.read : message.read);
    const matchesSearch = `${message.name} ${message.email} ${message.message} ${message.domain}`.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  }), [messages, filter, search]);

  const openMessage = (message: Message) => {
    setSelectedId(message.id);
    if (!message.read) markMessage(message.id, true);
  };

  return <div className="admin-page">
    <header className="admin-page-head"><div><span className="admin-eyebrow">Demandes reçues</span><h1>Messages <small className="admin-count-pill">{messages.length}</small></h1><p>Les demandes envoyées depuis le formulaire du site.</p></div><span className="admin-unread-summary"><span className="admin-online-dot" /> {unread} non lu{unread > 1 ? 's' : ''}</span></header>
    <div className="admin-table-toolbar"><div className="admin-search"><Icon name="search" /><input type="search" placeholder="Rechercher un nom, un e-mail…" value={search} onChange={event => setSearch(event.target.value)} aria-label="Rechercher un message" /></div><div className="admin-filters">{['all', 'unread', 'read'].map(value => <button key={value} type="button" className={filter === value ? 'active' : ''} onClick={() => setFilter(value)}>{value === 'all' ? 'Tous' : value === 'unread' ? 'Non lus' : 'Lus'}</button>)}</div></div>
    {filtered.length ? <div className="admin-inbox">
      <div className="admin-inbox-list">{filtered.map(message => <button type="button" key={message.id} className={`admin-inbox-item ${!message.read ? 'unread' : ''} ${selectedId === message.id ? 'selected' : ''}`} onClick={() => openMessage(message)}><span className="admin-message-avatar">{message.name.slice(0, 1).toUpperCase()}</span><div><div className="admin-inbox-meta"><strong>{message.name}</strong><span>{new Date(message.createdAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}</span></div><span className="admin-inbox-domain">{message.domain}</span><p>{message.message}</p></div>{!message.read && <i />}</button>)}</div>
      <div className="admin-inbox-detail">{selected ? <>
        <div className="admin-inbox-detail-head"><div><span className="admin-badge received">Demande reçue</span><h2>{selected.domain}</h2><p>Reçue le {new Date(selected.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })} à {new Date(selected.createdAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p></div><div className="admin-inbox-detail-actions"><button type="button" className="admin-icon-button" onClick={() => markMessage(selected.id, !selected.read)} title={selected.read ? 'Marquer non lu' : 'Marquer lu'}><Icon name="eye" width={16} height={16} /></button><button type="button" className="admin-icon-button danger" onClick={() => setToDelete(selected)} aria-label="Supprimer"><Icon name="trash" width={16} height={16} /></button></div></div>
        <div className="admin-message-sender"><span className="admin-message-avatar lg">{selected.name.slice(0, 1).toUpperCase()}</span><div><strong>{selected.name}</strong><a href={`mailto:${selected.email}`}>{selected.email}</a>{selected.phone && <a href={`tel:${selected.phone.replace(/\s/g, '')}`}>{selected.phone}</a>}</div></div>
        <div className="admin-message-body"><span className="admin-label">Message</span><p>{selected.message}</p></div>
        <div className="admin-message-reply"><a className="admin-button primary" href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re : ${selected.domain} - cabinet Maître Hanen Sayari`)}`}><Icon name="mail" /> Répondre par e-mail</a><small>Une réponse par e-mail ne sera pas enregistrée ici.</small></div>
      </> : <div className="admin-inbox-placeholder"><Icon name="mail" width={30} height={30} /><h3>Sélectionnez un message</h3><p>Le contenu de la demande s’affichera ici.</p></div>}</div>
    </div> : <EmptyState icon="mail" title="Aucun message à afficher" text={messages.length ? 'Aucun message ne correspond à votre recherche.' : 'Les demandes envoyées via le formulaire de contact du site apparaîtront ici. Vous pouvez aussi les recevoir par e-mail.'} />}
    {toDelete && <Modal title="Supprimer ce message ?" onClose={() => setToDelete(null)} size="small"><Confirm title={toDelete.name} text="Le message sera définitivement supprimé de la base du site." onConfirm={() => { deleteMessage(toDelete.id); if (selectedId === toDelete.id) setSelectedId(null); setToDelete(null); setToast('Suppression en cours.'); }} onCancel={() => setToDelete(null)} /></Modal>}
    {toast && <Toast message={toast} onClose={() => setToast('')} />}
  </div>;
}
