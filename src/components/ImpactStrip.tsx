import { useState } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { UI_COPY } from '../data/portfolioData';
import { Language } from '../types/portfolio';
import './ImpactStrip.scss';

interface ImpactStripProps {
  lang: Language;
}

export function ImpactStrip({ lang }: ImpactStripProps) {
  const items = UI_COPY.testimonials;
  const total = items.length;
  const [startIndex, setStartIndex] = useState(0);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  const goPrev = () => setStartIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setStartIndex((prev) => (prev + 1) % total);

  const visiblePair = [items[startIndex], items[(startIndex + 1) % total]];

  return (
    <section className="impact-strip" aria-label="Destaques e recomendações">
      <div className="impact-strip__container">
        <div className="impact-strip__metrics">
          {UI_COPY.metrics.map((metric) => (
            <div key={metric.value} className="metric-box">
              <strong className="metric-box__value">
                {lang === 'pt' ? metric.value : metric.valueEn}
              </strong>
              <span className="metric-box__label">{metric.label[lang]}</span>
            </div>
          ))}
        </div>

        <div
          className="testimonials-carousel"
          aria-roledescription="carousel"
          aria-label={lang === 'pt' ? 'Recomendações profissionais' : 'Professional endorsements'}
        >
          <div className="testimonials-carousel__header">
            <span className="testimonials-carousel__label">
              {lang === 'pt' ? 'RECOMENDAÇÕES' : 'ENDORSEMENTS'}
            </span>
            <div className="testimonials-carousel__controls">
              <button
                type="button"
                className="testimonials-carousel__btn"
                onClick={goPrev}
                aria-label={lang === 'pt' ? 'Recomendação anterior' : 'Previous endorsement'}
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                className="testimonials-carousel__btn"
                onClick={goNext}
                aria-label={lang === 'pt' ? 'Próxima recomendação' : 'Next endorsement'}
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>

          <div className="testimonials-carousel__grid">
            {visiblePair.map((item, slotIdx) => (
              <figure
                key={`${item.id}-${slotIdx}`}
                className={`testimonial-card ${item.isPlaceholder ? 'testimonial-card--placeholder' : ''} ${slotIdx === 1 ? 'testimonial-card--second' : ''}`}
              >
                <blockquote className="testimonial-card__quote">
                  “{item.quote[lang]}”
                </blockquote>
                <figcaption className="testimonial-card__footer">
                  <span className="testimonial-card__author">{item.author[lang]}</span>
                  <span className="testimonial-card__context">{item.context[lang]}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* 2 side-by-side square-ish spotlight photos */}
        <div className="spotlight-photos">
          {UI_COPY.spotlightPhotos.map((photo) => {
            const hasImg = Boolean(photo.url && !failedPhotos[photo.id]);
            return (
              <figure key={photo.id} className="spotlight-photo">
                <div className="spotlight-photo__frame">
                  {hasImg ? (
                    <img
                      src={photo.url}
                      alt={photo.caption[lang]}
                      className="spotlight-photo__img"
                      onError={() =>
                        setFailedPhotos((prev) => ({ ...prev, [photo.id]: true }))
                      }
                    />
                  ) : (
                    <div className="spotlight-photo__placeholder">
                      <ImageIcon size={24} strokeWidth={1.5} />
                      <span>{photo.caption[lang]}</span>
                      <code>{photo.placeholderHint}</code>
                    </div>
                  )}
                </div>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
