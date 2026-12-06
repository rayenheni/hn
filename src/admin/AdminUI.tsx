import { useEffect, useRef, useState, type ReactNode } from 'react';
import { SVGProps } from 'react';

export function Icon({ name, ...props }: { name: 'grid' | 'article' | 'scale' | 'question' | 'route' | 'mail' | 'settings' | 'plus' | 'edit' | 'trash' | 'search' | 'arrow' | 'close' | 'eye' | 'menu' | 'download' | 'upload' | 'check' } & SVGProps<SVGSVGElement>) {
  const paths: Record<string, ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    article: <><path d="M5 3h11l3 3v15H5V3Z" /><path d="M15 3v4h4M8 11h8M8 15h8M8 7h3" /></>,
    scale: <><path d="M12 3v18M6 21h12M4 8h16" /><path d="m4 8-2 5a4 4 0 0 0 8 0L8 8m8 0-2 5a4 4 0 0 0 8 0l-2-5" /></>,
    question: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.6 2.6 0 1 1 3.7 2.4c-.8.4-1.2 1-1.2 1.8v.3M12 17.5v.1" /></>,
    route: <><circle cx="6" cy="19" r="2" /><circle cx="18" cy="5" r="2" /><path d="M8 19h5a4 4 0 0 0 0-8H8a4 4 0 0 1 0-8h4" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m3 7 9 6 9-6" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2h-4v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3v-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.5V3h4v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.1v4h-.1a1.7 1.7 0 0 0-1.5 1Z" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    edit: <><path d="M4 20h4L20 8l-4-4L4 16v4Z" /><path d="m13.5 6.5 4 4" /></>,
    trash: <><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" /></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 4.5 4.5" /></>,
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    download: <><path d="M12 3v12m-5-5 5 5 5-5M4 20h16" /></>,
    upload: <><path d="M12 16V4m-5 5 5-5 5 5M4 20h16" /></>,
    check: <path d="m4 12 5 5L20 6" />,
  };
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

export function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, 3500);
    return () => window.clearTimeout(timer);
  }, [message, onClose]);
  return <div className="admin-toast" role="status"><Icon name="check" /> <span>{message}</span><button type="button" onClick={onClose} aria-label="Fermer"><Icon name="close" width={14} height={14} /></button></div>;
}

export function Modal({ title, subtitle, children, onClose, size = 'default' }: { title: string; subtitle?: string; children: ReactNode; onClose: () => void; size?: 'default' | 'wide' | 'small' }) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', handler); document.body.style.overflow = ''; };
  }, [onClose]);
  return <div className="admin-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div className={`admin-modal admin-modal-${size}`} role="dialog" aria-modal="true" aria-label={title}>
      <div className="admin-modal-head"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div><button type="button" className="admin-icon-button" onClick={onClose} aria-label="Fermer"><Icon name="close" /></button></div>
      <div className="admin-modal-body">{children}</div>
    </div>
  </div>;
}

type ImageFieldProps = { label: string; value: string; onChange: (value: string) => void; hint?: string; aspect?: 'portrait' | 'wide' | 'square' };

export function ImageField({ label, value, onChange, hint, aspect = 'wide' }: ImageFieldProps) {
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const handleFile = (file?: File) => {
    setError('');
    if (!file) return;
    if (!file.type.startsWith('image/')) { setError('Choisissez un fichier image.'); return; }
    if (file.size > 1.4 * 1024 * 1024) { setError('Image trop lourde : 1,4 Mo maximum.'); return; }
    const reader = new FileReader();
    reader.onload = () => onChange(String(reader.result));
    reader.readAsDataURL(file);
  };
  return <div className="admin-field admin-image-field">
    <span className="admin-label">{label}</span>
    <div className="admin-image-row">
      <div className={`admin-image-preview admin-image-${aspect}`}>{value ? <img src={value} alt="" /> : <span>Aucune image</span>}</div>
      <div className="admin-image-controls">
        <input className="admin-input" type="text" value={value} onChange={event => onChange(event.target.value)} placeholder="URL de l’image ou /images/…" aria-label={`${label} — URL`} />
        <div className="admin-image-buttons"><button type="button" className="admin-button secondary small" onClick={() => inputRef.current?.click()}><Icon name="upload" width={14} height={14} /> Téléverser</button>{value && <button type="button" className="admin-button ghost small" onClick={() => onChange('')}>Retirer</button>}</div>
        <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={event => { handleFile(event.target.files?.[0]); event.target.value = ''; }} />
        <p className="admin-hint">{error || hint || 'JPG, PNG ou WebP · 1,4 Mo maximum.'}</p>
      </div>
    </div>
  </div>;
}

export function EmptyState({ icon, title, text, action }: { icon: 'article' | 'mail' | 'question' | 'scale' | 'route'; title: string; text: string; action?: ReactNode }) {
  return <div className="admin-empty"><span><Icon name={icon} width={26} height={26} /></span><h3>{title}</h3><p>{text}</p>{action}</div>;
}

export function Confirm({ title, text, onConfirm, onCancel }: { title: string; text: string; onConfirm: () => void; onCancel: () => void }) {
  return <div className="admin-confirm"><Icon name="trash" /><h3>{title}</h3><p>{text}</p><div><button type="button" className="admin-button danger" onClick={onConfirm}>Supprimer définitivement</button><button type="button" className="admin-button secondary" onClick={onCancel}>Annuler</button></div></div>;
}
