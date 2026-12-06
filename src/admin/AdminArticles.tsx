import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useContent } from '../store/ContentContext';
import type { Article, ArticleSection } from '../data/articles';
import { Confirm, EmptyState, Icon, ImageField, Modal, Toast } from './AdminUI';

const blankArticle = (): Article => ({
  slug: '',
  title: '',
  category: 'Droit de la famille',
  date: new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()),
  dateISO: new Date().toISOString().slice(0, 10),
  readTime: '5 min',
  excerpt: '',
  cover: '/images/articles/law-book.jpg',
  imageAlt: '',
  featured: false,
  status: 'draft',
  takeaways: [''],
  sections: [{ heading: '', paragraphs: [''], list: [], quote: '' }],
});

const slugify = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);

export default function AdminArticles() {
  const { content, saveArticle, deleteArticle } = useContent();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [editing, setEditing] = useState<Article | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [toDelete, setToDelete] = useState<Article | null>(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (searchParams.get('new') === '1') {
      setEditing(blankArticle());
      setIsNew(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const filtered = useMemo(() => content.articles.filter(article => {
    const matchesStatus = status === 'all' || (status === 'published' ? article.status !== 'draft' : article.status === 'draft');
    const matchesSearch = `${article.title} ${article.category}`.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  }), [content.articles, search, status]);

  const openEditor = (article: Article, isNewArticle = false) => {
    setEditing(JSON.parse(JSON.stringify(article)) as Article);
    setIsNew(isNewArticle);
  };

  const confirmDelete = () => {
    if (!toDelete) return;
    deleteArticle(toDelete.slug);
    setToDelete(null);
    setToast('Article supprimé.');
  };

  return <div className="admin-page">
    <header className="admin-page-head"><div><span className="admin-eyebrow">Contenus du site</span><h1>Articles</h1><p>Rédigez et publiez les analyses juridiques du cabinet.</p></div><button className="admin-button primary" type="button" onClick={() => openEditor(blankArticle(), true)}><Icon name="plus" /> Nouvel article</button></header>

    <div className="admin-table-toolbar">
      <div className="admin-search"><Icon name="search" /><input type="search" placeholder="Rechercher un article…" value={search} onChange={event => setSearch(event.target.value)} aria-label="Rechercher un article" /></div>
      <div className="admin-filters">{['all', 'published', 'draft'].map(value => <button type="button" key={value} className={status === value ? 'active' : ''} onClick={() => setStatus(value)}>{value === 'all' ? 'Tous' : value === 'published' ? 'Publiés' : 'Brouillons'}</button>)}</div>
      <span className="admin-table-count">{filtered.length} article{filtered.length > 1 ? 's' : ''}</span>
    </div>

    {filtered.length ? <div className="admin-table-wrap"><table className="admin-table admin-articles-table"><thead><tr><th>Article</th><th>Catégorie</th><th>Date</th><th>Statut</th><th aria-label="Actions" /></tr></thead><tbody>{filtered.map(article => <tr key={article.slug}>
      <td><div className="admin-article-cell"><div className="admin-table-thumb">{article.cover ? <img src={article.cover} alt="" /> : <Icon name="article" />}</div><div><strong>{article.title}</strong><span>{article.readTime} de lecture{article.featured ? ' · À la une' : ''}</span></div></div></td>
      <td><span className="admin-category">{article.category}</span></td>
      <td><span className="admin-muted">{article.date}</span></td>
      <td><span className={`admin-badge ${article.status === 'draft' ? 'draft' : 'published'}`}>{article.status === 'draft' ? 'Brouillon' : 'Publié'}</span></td>
      <td><div className="admin-row-actions"><button type="button" onClick={() => openEditor(article)} title="Modifier" aria-label={`Modifier ${article.title}`}><Icon name="edit" width={16} height={16} /></button>{article.status !== 'draft' && <Link to={`/articles/${article.slug}`} target="_blank" title="Voir l’article" aria-label={`Voir ${article.title}`}><Icon name="eye" width={16} height={16} /></Link>}<button type="button" className="danger" onClick={() => setToDelete(article)} title="Supprimer" aria-label={`Supprimer ${article.title}`}><Icon name="trash" width={16} height={16} /></button></div></td>
    </tr>)}</tbody></table></div> : <EmptyState icon="article" title={search || status !== 'all' ? 'Aucun article trouvé' : 'La page articles est vide'} text={search || status !== 'all' ? 'Modifiez votre recherche ou vos filtres.' : 'Rédigez votre premier article pour alimenter le journal du cabinet.'} action={<button className="admin-button primary" type="button" onClick={() => openEditor(blankArticle(), true)}><Icon name="plus" /> Nouvel article</button>} />}

    <div className="admin-info-strip"><Icon name="article" /><p>Les articles enregistrés apparaissent immédiatement sur le site public selon leur statut. Un article « brouillon » reste visible uniquement dans cet espace.</p></div>

    {editing && <ArticleEditor article={editing} isNew={isNew} onClose={() => setEditing(null)} onSave={article => { saveArticle(article); setEditing(null); setToast(isNew ? 'Article créé.' : 'Article mis à jour.'); }} />}
    {toDelete && <Modal title="Supprimer cet article ?" onClose={() => setToDelete(null)} size="small"><Confirm title={toDelete.title} text="Cette action est définitive. L’article sera retiré du site public et de cet espace." onConfirm={confirmDelete} onCancel={() => setToDelete(null)} /></Modal>}
    {toast && <Toast message={toast} onClose={() => setToast('')} />}
  </div>;
}

function ArticleEditor({ article, isNew, onClose, onSave }: { article: Article; isNew: boolean; onClose: () => void; onSave: (article: Article) => void }) {
  const [draft, setDraft] = useState<Article>(article);
  const [error, setError] = useState('');
  const patch = (fields: Partial<Article>) => setDraft(current => ({ ...current, ...fields }));
  const setSection = (index: number, fields: Partial<ArticleSection>) => {
    const sections = [...(draft.sections || [])];
    sections[index] = { ...sections[index], ...fields };
    patch({ sections });
  };
  const addSection = () => patch({ sections: [...(draft.sections || []), { heading: '', paragraphs: [''], list: [], quote: '' }] });
  const removeSection = (index: number) => patch({ sections: draft.sections.filter((_, i) => i !== index) });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.title.trim() || !draft.excerpt.trim() || !draft.category.trim()) {
      setError('Le titre, la catégorie et le résumé sont obligatoires.');
      return;
    }
    const slug = draft.slug || slugify(draft.title);
    if (!slug) { setError('Le titre doit permettre de générer une adresse valide.'); return; }
    const sections = draft.sections.map(section => ({
      heading: section.heading?.trim() || undefined,
      paragraphs: section.paragraphs?.map(p => p.trim()).filter(Boolean),
      list: section.list?.map(p => p.trim()).filter(Boolean),
      quote: section.quote?.trim() || undefined,
    })).filter(section => section.heading || section.paragraphs?.length || section.list?.length || section.quote);
    onSave({
      ...draft,
      slug,
      title: draft.title.trim(),
      category: draft.category.trim(),
      cover: draft.cover.trim(),
      dateISO: draft.dateISO || new Date().toISOString().slice(0, 10),
      date: draft.dateISO ? new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${draft.dateISO}T12:00:00`)) : draft.date,
      readTime: draft.readTime || '5 min',
      takeaways: draft.takeaways.map(item => item.trim()).filter(Boolean),
      sections,
    });
  };

  const categories = Array.from(new Set(['Droit de la famille', 'Droit civil', 'Droit des affaires', 'Contentieux', 'Droit du travail']))

  return <Modal title={isNew ? 'Nouvel article' : 'Modifier l’article'} subtitle="Rédigez un contenu clair, structuré et vérifié." onClose={onClose} size="wide">
    <form className="admin-editor-form" onSubmit={submit}>
      <div className="admin-editor-grid">
        <div className="admin-editor-main">
          <label className="admin-field"><span className="admin-label">Titre de l’article *</span><input className="admin-input lg" value={draft.title} onChange={event => patch({ title: event.target.value })} placeholder="Ex. Comprendre vos droits avant de décider" required /></label>
          <label className="admin-field"><span className="admin-label">Résumé *</span><textarea className="admin-input" rows={3} value={draft.excerpt} onChange={event => patch({ excerpt: event.target.value })} placeholder="Une phrase claire qui donne envie de lire l’article." required /><span className="admin-hint">{draft.excerpt.length} caractères · affiché sur les cartes et dans les résultats de recherche.</span></label>
          <ImageField label="Image de couverture" value={draft.cover} onChange={value => patch({ cover: value })} hint="Recommandé : image paysage, 1600 × 1000 px environ." />
          <label className="admin-field"><span className="admin-label">Texte alternatif de l’image</span><input className="admin-input" value={draft.imageAlt} onChange={event => patch({ imageAlt: event.target.value })} placeholder="Décrire l’image pour l’accessibilité" /></label>

          <div className="admin-section-head"><div><h3>Corps de l’article</h3><p>Organisez le contenu en sections. Les champs facultatifs vides ne seront pas affichés.</p></div><button type="button" className="admin-button secondary small" onClick={addSection}><Icon name="plus" width={14} height={14} /> Ajouter une section</button></div>
          <div className="admin-sections">{draft.sections.map((section, index) => <div className="admin-section-card" key={index}>
            <div className="admin-section-title"><span>SECTION {String(index + 1).padStart(2, '0')}</span><button type="button" className="admin-icon-button danger" onClick={() => removeSection(index)} aria-label="Supprimer cette section"><Icon name="trash" width={15} height={15} /></button></div>
            <label className="admin-field"><span className="admin-label">Titre de la section</span><input className="admin-input" value={section.heading || ''} onChange={event => setSection(index, { heading: event.target.value })} placeholder="Ex. Les démarches à anticiper" /></label>
            <label className="admin-field"><span className="admin-label">Paragraphes</span><textarea className="admin-input" rows={4} value={(section.paragraphs || ['']).join('\n\n')} onChange={event => setSection(index, { paragraphs: event.target.value.split(/\n\s*\n/) })} placeholder="Un ou plusieurs paragraphes. Laissez une ligne vide entre deux paragraphes." /></label>
            <label className="admin-field"><span className="admin-label">Points clés <small>une ligne par point</small></span><textarea className="admin-input" rows={2} value={(section.list || []).join('\n')} onChange={event => setSection(index, { list: event.target.value.split('\n') })} placeholder="Premier point à retenir" /></label>
            <label className="admin-field"><span className="admin-label">Citation <small>facultatif</small></span><input className="admin-input" value={section.quote || ''} onChange={event => setSection(index, { quote: event.target.value })} placeholder="Une phrase à mettre en valeur" /></label>
          </div>)}</div>

          <div className="admin-section-head"><div><h3>À retenir</h3><p>Les repères affichés dans l’encadré latéral de l’article.</p></div><button type="button" className="admin-button secondary small" onClick={() => patch({ takeaways: [...draft.takeaways, ''] })}><Icon name="plus" width={14} height={14} /> Ajouter</button></div>
          <div className="admin-repeat-list">{draft.takeaways.map((item, index) => <div className="admin-repeat-row" key={index}><span>{index + 1}</span><input className="admin-input" value={item} onChange={event => patch({ takeaways: draft.takeaways.map((value, i) => i === index ? event.target.value : value) })} placeholder="Une idée clé à retenir" /><button type="button" className="admin-icon-button danger" onClick={() => patch({ takeaways: draft.takeaways.filter((_, i) => i !== index) })} aria-label="Supprimer"><Icon name="close" width={14} height={14} /></button></div>)}</div>
        </div>

        <aside className="admin-editor-aside">
          <div className="admin-aside-box">
            <h3>Publication</h3>
            <label className="admin-field"><span className="admin-label">Statut</span><select className="admin-input" value={draft.status || 'draft'} onChange={event => patch({ status: event.target.value as 'published' | 'draft' })}><option value="published">Publié</option><option value="draft">Brouillon</option></select></label>
            <label className="admin-field"><span className="admin-label">Date de publication</span><input className="admin-input" type="date" value={draft.dateISO} onChange={event => patch({ dateISO: event.target.value })} /></label>
            <label className="admin-checkbox"><input type="checkbox" checked={Boolean(draft.featured)} onChange={event => patch({ featured: event.target.checked })} /><span><strong>Mettre à la une</strong><small>Cet article pourra apparaître en tête du journal.</small></span></label>
            <div className="admin-aside-actions"><button className="admin-button primary wide" type="submit"><Icon name="check" /> {isNew ? 'Créer l’article' : 'Enregistrer'}</button><button className="admin-button secondary wide" type="button" onClick={onClose}>Annuler</button></div>
          </div>
          <div className="admin-aside-box">
            <h3>Classement</h3>
            <label className="admin-field"><span className="admin-label">Catégorie *</span><select className="admin-input" value={draft.category} onChange={event => patch({ category: event.target.value })}>{categories.map(category => <option key={category}>{category}</option>)}</select></label>
            <label className="admin-field"><span className="admin-label">Temps de lecture</span><input className="admin-input" value={draft.readTime} onChange={event => patch({ readTime: event.target.value })} placeholder="5 min" /></label>
            <label className="admin-field"><span className="admin-label">Adresse de l’article</span><input className="admin-input" value={draft.slug} onChange={event => patch({ slug: slugify(event.target.value) })} placeholder="generee-a-partir-du-titre" /><span className="admin-hint">/articles/{draft.slug || slugify(draft.title) || 'mon-article'}</span></label>
          </div>
          <div className="admin-aside-tip"><Icon name="eye" /><p>Relisez les informations juridiques et les dates avant de publier. Le contenu est votre responsabilité.</p></div>
        </aside>
      </div>
      {error && <p className="admin-form-error">{error}</p>}
    </form>
  </Modal>;
}
