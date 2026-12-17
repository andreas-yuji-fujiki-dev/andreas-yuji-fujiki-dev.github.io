import { KeyboardEvent, useState } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { GALLERY_SLIDES, UI_COPY } from '../data/portfolioData';
import { Language } from '../types/portfolio';
import './GalleryCarousel.scss';

interface GalleryCarouselProps {
  lang: Language;
}

export function GalleryCarousel({ lang }: GalleryCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const section = UI_COPY.sections.gallery;
  const total = GALLERY_SLIDES.length;
  const current = GALLERY_SLIDES[currentIndex];

  const goPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === 'ArrowRight') goNext();
  };

  const hasValidImage = Boolean(current.imageUrl && !failedImages[current.id]);

  return (
    <section id="gallery" className="section gallery">
      <div className="section-container">
        <header className="section-header">
          <span className="section-header__index">{section.index}</span>
          <h2 className="section-header__title">{section.title[lang]}</h2>
          <p className="section-header__subtitle">{section.subtitle[lang]}</p>
        </header>

        <div
          className="carousel-frame"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-roledescription="carousel"
          aria-label={section.title[lang]}
        >
          <div className="carousel-stage">
            {hasValidImage ? (
              <img
                src={current.imageUrl}
                alt={current.title[lang]}
                className="carousel-stage__img"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [current.id]: true }))
                }
              />
            ) : (
              <div className="carousel-placeholder">
                <ImageIcon size={28} strokeWidth={1.5} />
                <span className="carousel-placeholder__title">
                  {lang === 'pt'
                    ? 'Espaço pronto para sua imagem'
                    : 'Ready for your image'}
                </span>
                {current.placeholderHint && (
                  <code className="carousel-placeholder__path">
                    {current.placeholderHint}
                  </code>
                )}
              </div>
            )}

            <div className="carousel-nav-overlay">
              <button
                type="button"
                className="carousel-arrow"
                onClick={goPrev}
                aria-label={lang === 'pt' ? 'Imagem anterior' : 'Previous image'}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="carousel-arrow"
                onClick={goNext}
                aria-label={lang === 'pt' ? 'Próxima imagem' : 'Next image'}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="carousel-caption-bar">
            <div className="carousel-caption-bar__info">
              <div className="carousel-caption-bar__meta">
                <span className="carousel-counter">
                  0{currentIndex + 1} / 0{total}
                </span>
                <span className="carousel-tag">{current.tag[lang]}</span>
              </div>
              <h3 className="carousel-title">{current.title[lang]}</h3>
              <p className="carousel-desc">{current.caption[lang]}</p>
            </div>

            <div className="carousel-dots" role="tablist">
              {GALLERY_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === currentIndex}
                  aria-label={slide.title[lang]}
                  className={`carousel-dot ${idx === currentIndex ? 'is-active' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                >
                  <span>0{idx + 1}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
