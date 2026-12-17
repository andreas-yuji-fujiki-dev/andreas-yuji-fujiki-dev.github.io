import { useState } from 'react';
import { Award, ArrowUpRight, CheckCircle2, Clock, GraduationCap, CircleDashed } from 'lucide-react';
import { CERTIFICATIONS, UI_COPY, UNISA_TIMELINE } from '../data/portfolioData';
import { Language, SemesterStatus } from '../types/portfolio';
import './EducationSection.scss';

interface EducationSectionProps {
  lang: Language;
}

export function EducationSection({ lang }: EducationSectionProps) {
  const [selectedSemester, setSelectedSemester] = useState<number>(2);
  const section = UI_COPY.sections.education;

  const activeData =
    UNISA_TIMELINE.find((s) => s.number === selectedSemester) ?? UNISA_TIMELINE[1];

  const statusMeta: Record<SemesterStatus, { pt: string; en: string }> = {
    completed: { pt: 'Concluído', en: 'Completed' },
    current: { pt: 'Cursando agora', en: 'In Progress' },
    upcoming: { pt: 'Próximos semestres', en: 'Upcoming' },
  };

  return (
    <section id="education" className="section education">
      <div className="section-container">
        <header className="section-header">
          <span className="section-header__index">{section.index}</span>
          <h2 className="section-header__title">{section.title[lang]}</h2>
          <p className="section-header__subtitle">{section.subtitle[lang]}</p>
        </header>

        {/* UNISA Interactive Timeline */}
        <div className="unisa-card">
          <div className="unisa-card__top">
            <div className="unisa-card__brand">
              <div className="unisa-card__icon">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="unisa-card__title">
                  {lang === 'pt'
                    ? 'Bacharelado em Engenharia de Software (EAD)'
                    : 'B.Sc. in Software Engineering (EAD / Remote)'}
                </h3>
                <p className="unisa-card__sub">
                  UNISA · Universidade Santo Amaro · {lang === 'pt' ? 'Modalidade EAD · Início 01/2026' : 'Remote Degree · Started Jan 2026'} (8{' '}
                  {lang === 'pt' ? 'semestres' : 'semesters'})
                </p>
              </div>
            </div>

            <div className="unisa-card__progress-meta">
              <span>{lang === 'pt' ? '2º Semestre · 25% da jornada' : '2nd Semester · 25% progress'}</span>
              <div className="unisa-progress-bar" aria-hidden="true">
                <span style={{ width: '25%' }} />
              </div>
            </div>
          </div>

          <div className="semester-strip" role="tablist" aria-label="Semestres da faculdade">
            {UNISA_TIMELINE.map((sem) => {
              const isSelected = sem.number === selectedSemester;
              return (
                <button
                  key={sem.number}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`semester-node semester-node--${sem.status} ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedSemester(sem.number)}
                >
                  <span className="semester-node__num">S0{sem.number}</span>
                  <span className="semester-node__period">{sem.period}</span>
                </button>
              );
            })}
          </div>

          <div className="semester-detail">
            <div className="semester-detail__head">
              <div>
                <span className={`status-pill status-pill--${activeData.status}`}>
                  {activeData.status === 'completed' && <CheckCircle2 size={13} />}
                  {activeData.status === 'current' && <Clock size={13} />}
                  {activeData.status === 'upcoming' && <CircleDashed size={13} />}
                  <span>{statusMeta[activeData.status][lang]}</span>
                </span>
                <h4 className="semester-detail__focus">
                  {lang === 'pt'
                    ? `${activeData.number}º Semestre - ${activeData.focus.pt}`
                    : `Semester ${activeData.number} - ${activeData.focus.en}`}
                </h4>
              </div>
              <span className="semester-detail__period">{activeData.period}</span>
            </div>

            <div className="semester-detail__subjects">
              {activeData.subjects.map((sub, i) => (
                <div key={i} className="subject-pill">
                  <span className="subject-pill__idx">0{i + 1}</span>
                  <span>{sub[lang]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="certs-block">
          <div className="certs-block__head">
            <Award size={18} />
            <h3>{lang === 'pt' ? 'Certificações & Reconhecimentos' : 'Certifications & Credentials'}</h3>
          </div>

          <div className="certs-grid">
            {CERTIFICATIONS.map((cert) => (
              <article key={cert.id} className="cert-card">
                <div className="cert-card__top">
                  <span className="cert-card__year">{cert.year}</span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="cert-card__link"
                    >
                      <span>{lang === 'pt' ? 'Credencial' : 'Credential'}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
                <h4 className="cert-card__title">{cert.title}</h4>
                <p className="cert-card__issuer">{cert.issuer}</p>
                <div className="cert-card__skills">
                  {cert.skills.map((s) => (
                    <span key={s} className="pill-tag">
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
