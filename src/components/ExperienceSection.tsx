import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { EXPERIENCE_TIMELINE, UI_COPY } from '../data/portfolioData';
import { Language } from '../types/portfolio';
import './ExperienceSection.scss';

interface ExperienceSectionProps {
  lang: Language;
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const [openIds, setOpenIds] = useState<string[]>(() =>
    EXPERIENCE_TIMELINE.map((item) => item.id),
  );
  const section = UI_COPY.sections.experience;

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section id="experience" className="section experience">
      <div className="section-container">
        <header className="section-header">
          <span className="section-header__index">{section.index}</span>
          <h2 className="section-header__title">{section.title[lang]}</h2>
          <p className="section-header__subtitle">{section.subtitle[lang]}</p>
        </header>

        <div className="timeline">
          {EXPERIENCE_TIMELINE.map((item) => {
            const isOpen = openIds.includes(item.id);
            return (
              <article key={item.id} className={`timeline-item ${isOpen ? 'is-open' : ''}`}>
                <div className="timeline-item__rail" aria-hidden="true">
                  <span className="timeline-item__dot" />
                </div>

                <div className="timeline-item__card">
                  <div className="timeline-item__head">
                    <div className="timeline-item__meta">
                      <span className="timeline-item__period">{item.period[lang]}</span>
                      <span className="timeline-item__type">{item.type[lang]}</span>
                    </div>

                    <button
                      type="button"
                      className="timeline-item__btn"
                      onClick={() => toggleItem(item.id)}
                    >
                      <span>
                        {isOpen
                          ? lang === 'pt'
                            ? 'Menos detalhes'
                            : 'Less details'
                          : lang === 'pt'
                            ? 'Ver entregas'
                            : 'View details'}
                      </span>
                      {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </button>
                  </div>

                  <h3 className="timeline-item__role">{item.role[lang]}</h3>
                  <p className="timeline-item__company">{item.company}</p>
                  <p className="timeline-item__summary">{item.summary[lang]}</p>

                  {isOpen && (
                    <ul className="timeline-item__highlights">
                      {item.highlights.map((hl, index) => (
                        <li key={index}>{hl[lang]}</li>
                      ))}
                    </ul>
                  )}

                  <div className="timeline-item__tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="pill-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
