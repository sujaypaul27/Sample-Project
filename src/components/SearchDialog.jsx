import { useEffect, useMemo, useRef, useState } from 'react';
import { DEPARTMENTS, FACULTY_DIRECTORY, NAV_LINKS, NOTICES } from '../data/collegeData';

export function SearchDialog({ open, onClose, onNavigate, onOpenDepartment }) {
  const dialogRef = useRef(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const items = useMemo(() => {
    const all = [
      ...NAV_LINKS.map((n) => ({
        id: `page-${n.id}`,
        title: n.label,
        subtitle: 'Page',
        action: () => onNavigate(n.id),
      })),
      {
        id: 'page-news',
        title: 'News, Events & Notices',
        subtitle: 'Page',
        action: () => onNavigate('news'),
      },
      {
        id: 'page-downloads',
        title: 'Downloads & Circulars',
        subtitle: 'Page',
        action: () => onNavigate('downloads'),
      },
      {
        id: 'page-gallery',
        title: 'Gallery & Alumni',
        subtitle: 'Page',
        action: () => onNavigate('gallery'),
      },
      ...DEPARTMENTS.map((d) => ({
        id: `dept-${d.slug}`,
        title: `${d.code} — ${d.name}`,
        subtitle: `${d.level} • ${d.programmes.join(', ')}`,
        action: () => onOpenDepartment(d.slug),
      })),
      ...FACULTY_DIRECTORY.map((f) => ({
        id: `fac-${f.id}`,
        title: f.name,
        subtitle: `${f.designation} • ${f.department}`,
        action: () => onNavigate('faculty'),
      })),
      ...NOTICES.map((n) => ({
        id: `notice-${n.id}`,
        title: n.text,
        subtitle: `Notice • ${n.category}`,
        action: () => onNavigate(n.target),
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) {
      return all.slice(0, 8);
    }
    return all.filter(
      (item) =>
        item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q),
    );
  }, [query, onNavigate, onOpenDepartment]);

  return (
    <dialog
      ref={dialogRef}
      className="search-dialog"
      aria-label="Search R.M.D. Engineering College"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 800 }}>Search College Portal</h2>
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Close
        </button>
      </div>

      <input
        type="search"
        className="search-input"
        style={{ width: '100%', marginBottom: '16px' }}
        placeholder="Search programmes, departments, TNEA 1101, NIRF, faculty..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoFocus
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '320px', overflowY: 'auto' }}>
        {items.length === 0 ? (
          <p style={{ color: 'var(--ink-muted)' }}>No matching pages or programmes found.</p>
        ) : (
          items.map((item) => (
            <button
              key={item.id}
              type="button"
              className="search-result-btn"
              onClick={() => {
                item.action();
                onClose();
              }}
            >
              <strong style={{ fontSize: '0.9375rem' }}>{item.title}</strong>
              <span style={{ fontSize: '0.8125rem', color: 'var(--ink-muted)' }}>
                {item.subtitle}
              </span>
            </button>
          ))
        )}
      </div>
    </dialog>
  );
}
