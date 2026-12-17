import { Quote } from 'lucide-react';
import { UI_COPY } from '../data/portfolioData';
import { Language } from '../types/portfolio';
import './ImpactStrip.scss';

interface ImpactStripProps {
  lang: Language;
}

export function ImpactStrip({ lang }: ImpactStripProps) {
  return (
    <section className="impact-strip" aria-label="Destaques e recomendação">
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

        <figure className="testimonial-card">
          <div className="testimonial-card__icon" aria-hidden="true">
            <Quote size={20} />
          </div>
          <blockquote className="testimonial-card__quote">
            “{UI_COPY.testimonial.quote[lang]}”
          </blockquote>
          <figcaption className="testimonial-card__footer">
            <span className="testimonial-card__author">{UI_COPY.testimonial.author[lang]}</span>
            <span className="testimonial-card__context">{UI_COPY.testimonial.context[lang]}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
