import { useState, useEffect, useCallback } from 'react';

export function PDFViewer({ src, title = 'Document', mode = 'inline' }) {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => {
    setOpen(false);
    document.body.classList.remove('modal-open');
  }, []);

  useEffect(() => {
    if (mode !== 'modal' || !open) return;
    document.body.classList.add('modal-open');
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('modal-open');
    };
  }, [open, mode, close]);

  if (mode === 'modal') {
    return (
      <>
        <button
          className="btn btn--primary"
          onClick={() => setOpen(true)}
          type="button"
        >
          View {title}
        </button>
        <a className="btn btn--outline" href={src} download>
          Download PDF
        </a>
        {open && (
          <div className="pdf-viewer__modal-overlay" onClick={close}>
            <div
              className="pdf-viewer__modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="pdf-viewer__modal-close"
                onClick={close}
                aria-label="Close PDF viewer"
                type="button"
              >
                ×
              </button>
              <iframe src={src} title={title} />
            </div>
          </div>
        )}
      </>
    );
  }

  // Inline mode
  return (
    <div className="pdf-viewer">
      <div className="pdf-viewer" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <button
          className="article-card__btn article-card__btn--primary"
          onClick={() => setOpen(!open)}
          type="button"
        >
          {open ? 'Close' : 'Read on site'}
        </button>
        <a className="article-card__btn article-card__btn--secondary" href={src} download>
          Download PDF
        </a>
      </div>
      <div className={`pdf-viewer__frame${open ? ' pdf-viewer__frame--open' : ''}`}>
        {open && <iframe src={src} title={title} />}
      </div>
    </div>
  );
}
