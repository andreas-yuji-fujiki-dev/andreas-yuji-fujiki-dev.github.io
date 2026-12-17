import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react';
import { Language } from '../types/portfolio';
import './ImageLightbox.scss';

export interface LightboxSlide {
  id: string;
  url?: string;
  tag?: string;
  title: string;
  caption?: string;
  placeholderHint?: string;
}

interface ImageLightboxProps {
  slides: LightboxSlide[];
  activeIndex: number;
  lang: Language;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function ImageLightbox({
  slides,
  activeIndex,
  lang,
  onChangeIndex,
  onClose,
}: ImageLightboxProps) {
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const total = slides.length;
  const current = slides[activeIndex];

  const goPrev = () => onChangeIndex(activeIndex === 0 ? total - 1 : activeIndex - 1);
  const goNext = () => onChangeIndex(activeIndex === total - 1 ? 0 : activeIndex + 1);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && total > 1) {
        onChangeIndex(activeIndex === 0 ? total - 1 : activeIndex - 1);
      }
      if (e.key === 'ArrowRight' && total > 1) {
        onChangeIndex(activeIndex === total - 1 ? 0 : activeIndex + 1);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, total, onChangeIndex, onClose]);

  if (!current) return null;

  const hasValidImage = Boolean(current.url && !failed[current.id]);

  return createPortal(
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
    >
      <div className="lightbox-shell" onClick={(e) => e.stopPropagation()}>
        <header className="lightbox-topbar">
          <div className="lightbox-topbar__meta">
            <span className="lightbox-counter">
              0{activeIndex + 1} / 0{total}
            </span>
            {current.tag && <span className="lightbox-tag">{current.tag}</span>}
          </div>

          <button
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label={lang === 'pt' ? 'Fechar visualização' : 'Close viewer'}
          >
            <X size={18} />
          </button>
        </header>

        <div className="lightbox-stage">
          {hasValidImage ? (
            <img
              src={current.url}
              alt={current.title}
              className="lightbox-stage__img"
              onError={() => setFailed((prev) => ({ ...prev, [current.id]: true }))}
            />
          ) : (
            <div className="lightbox-placeholder">
              <ImageIcon size={36} strokeWidth={1.4} />
              <strong>{current.title}</strong>
              {current.placeholderHint && <code>{current.placeholderHint}</code>}
            </div>
          )}

          {total > 1 && (
            <>
              <button
                type="button"
                className="lightbox-arrow lightbox-arrow--prev"
                onClick={goPrev}
                aria-label={lang === 'pt' ? 'Imagem anterior' : 'Previous image'}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="lightbox-arrow lightbox-arrow--next"
                onClick={goNext}
                aria-label={lang === 'pt' ? 'Próxima imagem' : 'Next image'}
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        <footer className="lightbox-footer">
          <div className="lightbox-footer__text">
            <h4>{current.title}</h4>
            {current.caption && <p>{current.caption}</p>}
          </div>

          {total > 1 && (
            <div className="lightbox-dots" role="tablist">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`lightbox-dot ${idx === activeIndex ? 'is-active' : ''}`}
                  onClick={() => onChangeIndex(idx)}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          )}
        </footer>
      </div>
    </div>,
    document.body,
  );
}
