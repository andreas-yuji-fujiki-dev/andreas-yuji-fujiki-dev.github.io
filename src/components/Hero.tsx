import { FormEvent, useRef, useState } from 'react';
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

interface TermEntry {
  id: number;
  cmd: string;
  lines: string[];
}

function getCurrentAge(year: number, month: number, day: number): number {
  const today = new Date();
  let age = today.getFullYear() - year;
  const monthDiff = today.getMonth() + 1 - month;
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < day)) {
    age -= 1;
  }
  return age;
}

const QUICK_COMMANDS = ['help', 'stack', 'cloud', 'projects', 'clear'] as const;

export function Hero({ lang }: HeroProps) {
  const copy = UI_COPY.hero;
  const age = getCurrentAge(2007, 3, 15);
  const inputRef = useRef<HTMLInputElement>(null);

  const eyebrowText =
    lang === 'pt'
      ? `ANDREAS YUJI FUJIKI · ${age} ANOS · SÃO PAULO, BR`
      : `ANDREAS YUJI FUJIKI · ${age} Y/O · SÃO PAULO, BR`;

  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TermEntry[]>([
    {
      id: 1,
      cmd: 'fastfetch --minimal',
      lines: [
        `user      andreas (${age}y · SP/BR)`,
        'role      Fullstack Engineer · Product-driven',
        'desktop   Omarchy Linux',
        'homelab   Ubuntu Server (makkina.soul)',
        'cloud     Cloudflare · AWS · Azure',
        'ai        Claude · Antigravity · OCR',
      ],
    },
  ]);

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    let lines: string[];

    switch (cmd) {
      case 'help':
        lines =
          lang === 'pt'
            ? [
                'comandos: whoami, stack, cloud, ai, projects, contact, clear',
                'dica: clique nos atalhos abaixo ou digite qualquer comando.',
              ]
            : [
                'commands: whoami, stack, cloud, ai, projects, contact, clear',
                'tip: click any shortcut below or type a command.',
              ];
        break;
      case 'whoami':
        lines = [
          `Andreas Yuji Fujiki (${age}y) - São Paulo, BR`,
          lang === 'pt'
            ? 'Codando desde os 11 · Eng. Software EAD (UNISA) · CLT/PJ'
            : 'Coding since age 11 · B.Sc. Software Eng. (UNISA) · Full-time/Contract',
        ];
        break;
      case 'stack':
        lines = [
          'frontend  TypeScript · React · React Native · Svelte · SCSS',
          'backend   Node.js · NestJS · Express · Prisma · MariaDB · PHP',
          'arch      Microservices · REST · Asaas Payments · Kanban',
        ];
        break;
      case 'cloud':
        lines = [
          'providers Cloudflare · AWS · Azure',
          'servers   Ubuntu Server · VPS · Self-Hosting',
          'desktop   Mint -> Pop!_OS -> Ubuntu -> Arch -> Fedora -> MX -> Kubuntu -> Omarchy',
        ];
        break;
      case 'ai':
        lines = [
          'tools     Claude · Antigravity · OCR & Vision',
          lang === 'pt'
            ? 'pratica   Engenharia de prompts · Revisão de código · Agentes no homelab'
            : 'workflow  Prompt engineering · AI code review · Self-hosted agents',
        ];
        break;
      case 'projects':
        lines = [
          '01 webswitch-browser  (web browser for devs)',
          '02 makkina.soul       (self-hosted life OS + Claude + WhatsApp)',
          '03 me-indica-la       (local services marketplace + billing)',
          '04 omarchy-plugins    (storefront + keymap-picker OSS)',
        ];
        break;
      case 'contact':
        lines = [
          `email     ${PROFILE_LINKS.email}`,
          'whatsapp  +55 11 99235-1116',
          'instagram @sun.developer',
        ];
        break;
      case 'cat':
      case 'meow':
        lines = ['(=^･ω･^=)  meow.sh running smoothly on omarchy.'];
        break;
      default:
        lines = [
          lang === 'pt'
            ? `zsh: comando não encontrado: ${cmd} (tente "help")`
            : `zsh: command not found: ${cmd} (try "help")`,
        ];
    }

    setHistory((prev) => [...prev.slice(-3), { id: Date.now(), cmd, lines }]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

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

        {/* Real interactive minimal shell (Ghostty / Omarchy style) */}
        <div className="hero__visual">
          <div className="hero__visual-header">
            <span className="hero__status-pill">{copy.badge[lang]}</span>
          </div>
          <div className="spec-card-wrap">
            <div className="spec-cat-perch" title="meow.sh">
              <BlackCatSvg className="spec-cat-svg" />
            </div>

            <div
              className="shell-box"
              onClick={() => inputRef.current?.focus()}
            >
              <div className="shell-box__bar">
                <span className="shell-box__title">zsh · andreas@omarchy:~</span>
                <span className="shell-box__server">
                  <ServerLedsSvg />
                  <span>ubuntu-server</span>
                </span>
              </div>

              <div className="shell-box__output" aria-live="polite">
                {history.map((entry) => (
                  <div key={entry.id} className="shell-entry">
                    <div className="shell-entry__cmd">
                      <span className="shell-prompt">~</span>
                      <span className="shell-arrow">❯</span>
                      <span>{entry.cmd}</span>
                    </div>
                    <div className="shell-entry__lines">
                      {entry.lines.map((line, i) => (
                        <div key={i} className="shell-line">
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                <form className="shell-input-row" onSubmit={handleSubmit}>
                  <span className="shell-prompt">~</span>
                  <span className="shell-arrow">❯</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="shell-input"
                    spellCheck={false}
                    autoComplete="off"
                    aria-label={lang === 'pt' ? 'Comando do terminal' : 'Terminal command'}
                    placeholder={lang === 'pt' ? 'digite "help"...' : 'type "help"...'}
                  />
                </form>
              </div>

              <div className="shell-box__shortcuts">
                {QUICK_COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    className="shell-shortcut"
                    onClick={(e) => {
                      e.stopPropagation();
                      runCommand(cmd);
                      inputRef.current?.focus();
                    }}
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
