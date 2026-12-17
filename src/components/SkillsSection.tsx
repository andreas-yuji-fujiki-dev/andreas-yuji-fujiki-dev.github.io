import { Code2, Database, Server, Compass, Terminal, Sparkles, ArrowRight } from 'lucide-react';
import { LINUX_DISTROS, SKILL_GROUPS, UI_COPY } from '../data/portfolioData';
import { Language } from '../types/portfolio';
import { TechMarquee } from './TechMarquee';
import { SpotlightPhotoPair } from './SpotlightPhotoPair';
import './SkillsSection.scss';

interface SkillsSectionProps {
  lang: Language;
}

const ICONS: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Database,
  infra: Server,
  product: Compass,
};

export function SkillsSection({ lang }: SkillsSectionProps) {
  const section = UI_COPY.sections.skills;

  return (
    <section id="skills" className="section skills">
      <div className="section-container">
        <header className="section-header">
          <span className="section-header__index">{section.index}</span>
          <h2 className="section-header__title">{section.title[lang]}</h2>
          <p className="section-header__subtitle">{section.subtitle[lang]}</p>
        </header>

        <TechMarquee lang={lang} />

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => {
            const Icon = ICONS[group.id] ?? Code2;
            const isProduct = group.id === 'product';
            return (
              <div
                key={group.id}
                className={`skill-card ${isProduct ? 'skill-card--accent' : ''}`}
              >
                <div className="skill-card__icon">
                  <Icon size={20} />
                </div>
                <h3 className="skill-card__title">{group.title[lang]}</h3>
                <p className="skill-card__subtitle">{group.subtitle[lang]}</p>
                <div className="skill-card__list">
                  {group.skills.map((skill) => (
                    <span key={skill} className="skill-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* AI Workflow Highlight + Linux Distro Trail */}
        <div className="skills-extras">
          <div className="extra-panel extra-panel--ai">
            <div className="extra-panel__head">
              <div className="extra-panel__title-wrap">
                <Sparkles size={16} className="extra-panel__icon" />
                <h3>
                  {lang === 'pt'
                    ? 'AI-Assisted Engineering'
                    : 'AI-Assisted Engineering'}
                </h3>
              </div>
              <span className="extra-panel__tag">WORKFLOW</span>
            </div>
            <p className="extra-panel__desc">
              {lang === 'pt'
                ? 'Uso diário avançado de Claude e Antigravity para acelerar arquitetura, escrita de prompts estruturados, refatoração segura e revisão crítica de código sem abrir mão do entendimento técnico.'
                : 'Daily hands-on fluency with Claude and Antigravity for architecture exploration, structured prompting, safe refactoring, and critical code reviews without sacrificing engineering rigor.'}
            </p>
            <div className="extra-panel__chips">
              <span>Claude</span>
              <span>Antigravity</span>
              <span>{lang === 'pt' ? 'Engenharia de Prompts' : 'Prompt Engineering'}</span>
              <span>{lang === 'pt' ? 'Revisão de Código' : 'Code Review'}</span>
            </div>
          </div>

          <div className="extra-panel extra-panel--linux">
            <div className="extra-panel__head">
              <div className="extra-panel__title-wrap">
                <Terminal size={16} className="extra-panel__icon" />
                <h3>
                  {lang === 'pt'
                    ? 'Jornada Linux (em ordem de uso)'
                    : 'Linux Journey (chronological)'}
                </h3>
              </div>
              <span className="extra-panel__server-badge">+ Ubuntu Server</span>
            </div>

            <div className="distro-trail" aria-label="Distribuições Linux utilizadas">
              {LINUX_DISTROS.map((distro, index) => (
                <div key={distro.name} className="distro-step">
                  <span
                    className={`distro-pill ${distro.current ? 'is-current' : ''}`}
                  >
                    <span className="distro-pill__idx">0{index + 1}</span>
                    <span>{distro.name}</span>
                    {distro.current && (
                      <em className="distro-pill__now">
                        {lang === 'pt' ? 'atual' : 'now'}
                      </em>
                    )}
                  </span>
                  {index < LINUX_DISTROS.length - 1 && (
                    <ArrowRight size={13} className="distro-arrow" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2 side-by-side spotlight photos after Technical Skills */}
        <SpotlightPhotoPair photos={UI_COPY.skillsSpotlightPhotos} lang={lang} />
      </div>
    </section>
  );
}
