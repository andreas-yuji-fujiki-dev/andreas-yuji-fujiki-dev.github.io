import { useState } from 'react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
} from 'lucide-react';
import { PROFILE_LINKS, UI_COPY } from '../data/portfolioData';
import { Language } from '../types/portfolio';
import { BlackCatSvg, ServerLedsSvg } from './SubtleIcons';
import './Hero.scss';

interface HeroProps {
  lang: Language;
}

type SpecTab = 'profile' | 'deliveries' | 'fetch';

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

        {/* Clean Engineering Spec Sheet (no fake macOS dots or AI clichés) */}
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
                <span className="spec-card__filename">andreas@omarchy</span>
                <span className="spec-card__server-meta">
                  <ServerLedsSvg />
                  <span>UBUNTU HOME SERVER</span>
                </span>
              </div>

              <div className="spec-card__tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'profile'}
                  className={`spec-card__tab ${activeTab === 'profile' ? 'is-active' : ''}`}
                  onClick={() => setActiveTab('profile')}
                >
                  <span>01 {lang === 'pt' ? 'Perfil' : 'Profile'}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'deliveries'}
                  className={`spec-card__tab ${activeTab === 'deliveries' ? 'is-active' : ''}`}
                  onClick={() => setActiveTab('deliveries')}
                >
                  <span>02 {lang === 'pt' ? 'Entregas' : 'Track'}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'fetch'}
                  className={`spec-card__tab ${activeTab === 'fetch' ? 'is-active' : ''}`}
                  onClick={() => setActiveTab('fetch')}
                >
                  <span>03 fastfetch</span>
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
                        {lang === 'pt' ? '11 anos (8+ anos)' : 'Age 11 (8+ yrs)'}
                      </span>
                    </div>
                    <div className="spec-row">
                      <span className="spec-row__key">degree</span>
                      <span className="spec-row__val">
                        {lang === 'pt'
                          ? 'Eng. Software EAD · UNISA'
                          : 'Software Eng. · UNISA'}
                      </span>
                    </div>
                    <div className="spec-row">
                      <span className="spec-row__key">core_stack</span>
                      <div className="spec-row__tags">
                        <span>TypeScript</span>
                        <span>React</span>
                        <span>Node</span>
                        <span>AI</span>
                        <span>Cloud</span>
                        <span>Linux</span>
                      </div>
                    </div>
                    <div className="spec-row">
                      <span className="spec-row__key">languages</span>
                      <span className="spec-row__val">
                        {lang === 'pt'
                          ? 'PT-BR (Nativo) · EN (Interm.)'
                          : 'PT-BR (Native) · EN (Interm.)'}
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === 'deliveries' && (
                  <div className="spec-panel spec-panel--proof">
                    <div className="proof-item">
                      <span className="proof-item__num">01</span>
                      <div>
                        <strong>60s → 1.5s</strong>
                        <p>
                          {lang === 'pt'
                            ? 'Refatoração de legado reduzindo carregamento de >1min para 1-2s.'
                            : 'Refactored legacy app cutting load time from >1min to 1-2s.'}
                        </p>
                      </div>
                    </div>
                    <div className="proof-item">
                      <span className="proof-item__num">02</span>
                      <div>
                        <strong>{lang === 'pt' ? 'Projeto B2B & PRs' : 'B2B Lead & PR Reviews'}</strong>
                        <p>
                          {lang === 'pt'
                            ? 'Liderança técnica B2B, revisão de PRs, Kanban e entrevistas na eCatalogos.'
                            : 'Spearheaded B2B project, PR reviews, Kanban & hiring at eCatalogos.'}
                        </p>
                      </div>
                    </div>
                    <div className="proof-item">
                      <span className="proof-item__num">03</span>
                      <div>
                        <strong>Cloud, AI & Microservices</strong>
                        <p>
                          {lang === 'pt'
                            ? 'Cloudflare, AWS, Azure, microsserviços, Claude, OCR e plugins Linux.'
                            : 'Cloudflare, AWS, Azure, microservices, Claude, OCR & Linux OSS.'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'fetch' && (
                  <div className="spec-panel spec-panel--fetch">
                    <div className="fetch-row">
                      <span className="fetch-key">user</span>
                      <span className="fetch-val">andreas ({age}y · SP/BR)</span>
                    </div>
                    <div className="fetch-row">
                      <span className="fetch-key">desktop</span>
                      <span className="fetch-val">Omarchy Linux</span>
                    </div>
                    <div className="fetch-row">
                      <span className="fetch-key">homelab</span>
                      <span className="fetch-val">Ubuntu Server (makkina.soul)</span>
                    </div>
                    <div className="fetch-row">
                      <span className="fetch-key">cloud</span>
                      <span className="fetch-val">Cloudflare · AWS · Azure</span>
                    </div>
                    <div className="fetch-row">
                      <span className="fetch-key">ai_tools</span>
                      <span className="fetch-val">Claude · Antigravity</span>
                    </div>
                    <div className="fetch-row">
                      <span className="fetch-key">off_duty</span>
                      <span className="fetch-val">MTG · One Piece · RE · Gym</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
