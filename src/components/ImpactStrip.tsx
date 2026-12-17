import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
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
  const [paused, setPaused] = useState(false);

  const goPrev = () => setStartIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setStartIndex((prev) => (prev + 1) % total);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setStartIndex((prev) => (prev + 1) % total);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, total]);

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
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-roledescription="carousel"
          aria-label={lang === 'pt' ? 'Recomendações profissionais' : 'Professional endorsements'}
        >
          <div className="testimonials-carousel__header">
            <span className="testimonials-carousel__label">
              {lang === 'pt' ? 'RECOMENDAÇÕES' : 'ENDORSEMENTS'} · 0{startIndex + 1}/0{total}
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
      </div>
    </section>
  );
}
