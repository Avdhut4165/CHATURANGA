import { useEffect, type ReactNode } from 'react';

export function Modal({ title, children, onClose, wide }: { title: string; children: ReactNode; onClose?: () => void; wide?: boolean }) {
  useEffect(() => {
    if (!onClose) return;
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);
  return (
    <div className="overlay" onClick={onClose}>
      <div className={`modal ${wide ? 'modal--wide' : ''}`} role="dialog" aria-modal aria-label={title} onClick={e => e.stopPropagation()}>
        <h2>{title}</h2>
        {children}
        {onClose && <button className="btn btn--ghost modal__close" onClick={onClose}>Close</button>}
      </div>
    </div>
  );
}
