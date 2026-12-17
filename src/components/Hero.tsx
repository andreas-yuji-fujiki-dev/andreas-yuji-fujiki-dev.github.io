import { useState } from 'react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Terminal,
  Cpu,
  Layers,
  CheckCircle2,
} from 'lucide-react';
import { PROFILE_LINKS, UI_COPY } from '../data/portfolioData';
import { Language } from '../types/portfolio';
import { BlackCatSvg, ServerLedsSvg } from './SubtleIcons';
import './Hero.scss';

interface HeroProps {
  lang: Language;
}

type SpecTab = 'profile' | 'architecture' | 'terminal';

function getCurrentAge(year: number, month: number, day: number): number {
  const today = new Date();
  let age = today.getFullYear() - year;
  const monthDiff = today.getMonth() + 1 - month;
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < day)) {
    age -= 1;
  }
  return age;
}

export function Hero({ lang }: HeroProps) {
  const [activeTab, setActiveTab] = useState<SpecTab>('profile');
  const copy = UI_COPY.hero;
  const age = getCurrentAge(2007, 3, 15);
  const eyebrowText =
    lang === 'pt'
      ? `ANDREAS YUJI FUJIKI · ${age} ANOS · SÃO PAULO, BR`
      : `ANDREAS YUJI FUJIKI · ${age} Y/O · SÃO PAULO, BR`;

  return (
    <section id="top" className="hero">
      <div className="hero__container">
        <div className="hero__content">
          <p className="hero__eyebrow">{eyebrowText}</p>

          <h1 className="hero__title">
            {copy.titleLine1[lang]}
            <br />
            <span className="hero__title-accent">{copy.titleLine2[lang]}</span>
          </h1>

          <p className="hero__description">{copy.description[lang]}</p>

          <div className="hero__objective">
            <span className="hero__objective-label">{copy.objectiveLabel[lang]}</span>
            <p className="hero__objective-text">{copy.objectiveText[lang]}</p>
          </div>

          <div className="hero__actions">
            <a href={PROFILE_LINKS.cvUrl} download className="btn btn--primary">
              <Download size={16} />
              <span>{copy.ctaCv[lang]}</span>
            </a>

            <a href="#contact" className="btn btn--secondary">
              <span>{copy.ctaContact[lang]}</span>
              <ArrowRight size={16} />
            </a>

            <div className="hero__socials">
              <a
                href={PROFILE_LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="hero__icon-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={PROFILE_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hero__icon-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Product Spec Card (Bold Tech Clean Art) */}
        <div className="hero__visual">
          <div className="hero__visual-header">
            <span className="hero__status-pill">{copy.badge[lang]}</span>
          </div>
          <div className="spec-card-wrap">
            <div className="spec-cat-perch" title="meow.sh">
              <BlackCatSvg className="spec-cat-svg" />
            </div>
            <div className="spec-card">
            <div className="spec-card__topbar">
              <div className="spec-card__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="spec-card__filename">engineer.spec.ts</span>
              <span className="spec-card__version">v2026.12</span>
            </div>

            <div className="spec-card__tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'profile'}
                className={`spec-card__tab ${activeTab === 'profile' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                <Cpu size={14} />
                <span>{lang === 'pt' ? 'Resumo' : 'Profile'}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'architecture'}
                className={`spec-card__tab ${activeTab === 'architecture' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('architecture')}
              >
                <Layers size={14} />
                <span>{lang === 'pt' ? 'Destaques' : 'Proof'}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'terminal'}
                className={`spec-card__tab ${activeTab === 'terminal' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('terminal')}
              >
                <Terminal size={14} />
                <span>Terminal</span>
              </button>
            </div>

            <div className="spec-card__body">
              {activeTab === 'profile' && (
                <div className="spec-panel">
                  <div className="spec-row">
                    <span className="spec-row__key">role</span>
                    <span className="spec-row__val">Fullstack & Product Engineer</span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-row__key">coding_since</span>
                    <span className="spec-row__val">
                      {lang === 'pt' ? '11 anos (8+ anos de prática)' : 'Age 11 (8+ yrs hands-on)'}
                    </span>
                  </div>
                  <div className="spec-row">
                    <span className="spec-row__key">degree</span>
                    <span className="spec-row__val">
                      {lang === 'pt'
                        ? 'Eng. de Software · UNISA (2026–2029)'
                        : 'Software Eng. · UNISA (2026–2029)'}
                    </span>
                  </div>
                  <div className="spec-row spec-row--stack">
                    <span className="spec-row__key">core_stack</span>
                    <div className="spec-row__tags">
                      <span>TypeScript</span>
                      <span>React</span>
                      <span>Node</span>
                      <span>PHP</span>
                      <span>Laravel</span>
                      <span>AI</span>
                      <span>Cloud</span>
                      <span>Linux</span>
                    </div>
                  </div>
                  <div className="spec-row">
                    <span className="spec-row__key">languages</span>
                    <span className="spec-row__val">
                      {lang === 'pt'
                        ? 'PT-BR (Nativo) · EN (Intermediário)'
                        : 'PT-BR (Native) · EN (Intermediate)'}
                    </span>
                  </div>
                </div>
              )}

              {activeTab === 'architecture' && (
                <div className="spec-panel spec-panel--proof">
                  <div className="proof-item">
                    <CheckCircle2 size={16} className="proof-item__icon" />
                    <div>
                      <strong>{lang === 'pt' ? 'Performance 30x+' : '30x+ Performance'}</strong>
                      <p>
                        {lang === 'pt'
                          ? 'Refatoração de legado de >1min para 1–2s de carregamento.'
                          : 'Refactored legacy app from >1min down to 1–2s load time.'}
                      </p>
                    </div>
                  </div>
                  <div className="proof-item">
                    <CheckCircle2 size={16} className="proof-item__icon" />
                    <div>
                      <strong>{lang === 'pt' ? 'Liderança & Processo' : 'Leadership & Process'}</strong>
                      <p>
                        {lang === 'pt'
                          ? 'Kanban implantado, testes técnicos criados e entrevistas conduzidas.'
                          : 'Introduced Kanban, authored hiring tests, interviewed devs.'}
                      </p>
                    </div>
                  </div>
                  <div className="proof-item">
                    <CheckCircle2 size={16} className="proof-item__icon" />
                    <div>
                      <strong>{lang === 'pt' ? 'AI, Cloud & Microservices' : 'AI, Cloud & Microservices'}</strong>
                      <p>
                        {lang === 'pt'
                          ? 'Cloudflare, AWS, Azure, microsserviços, Claude, OCR e servidores Linux.'
                          : 'Cloudflare, AWS, Azure, microservices, Claude, OCR & Linux servers.'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'terminal' && (
                <div className="spec-panel spec-panel--terminal">
                  <div className="term-line">
                    <span className="term-prompt">$</span> whoami
                  </div>
                  <div className="term-out">andreas-yuji-fujiki ({age}y · SP/BR)</div>

                  <div className="term-line">
                    <span className="term-prompt">$</span> cat ./mindset.txt
                  </div>
                  <div className="term-out">
                    {lang === 'pt'
                      ? 'Código limpo + visão de produto + zero medo de legado.'
                      : 'Clean code + product vision + fearless with legacy.'}
                  </div>

                  <div className="term-line">
                    <span className="term-prompt">$</span> ls ./flagships
                  </div>
                  <div className="term-out term-out--accent">
                    webswitch-browser/ makkina.soul/ me-indica-la/ omarchy-plugins/
                  </div>

                  <div className="term-line">
                    <span className="term-prompt">$</span>{' '}
                    <span className="term-cursor" aria-hidden="true" />
                  </div>
                </div>
              )}
            </div>

            <div className="spec-card__footer">
              <span className="spec-card__server-meta">
                <ServerLedsSvg />
                <span>OMARCHY DESKTOP · UBUNTU SERVER</span>
              </span>
              <span className="spec-card__ready">● READY TO SHIP</span>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
