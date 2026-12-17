import { FormEvent, useState } from 'react';
import {
  BookOpen,
  Check,
  Copy,
  Dumbbell,
  Gamepad2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  Server,
} from 'lucide-react';
import { PROFILE_LINKS, UI_COPY } from '../data/portfolioData';
import { Language } from '../types/portfolio';
import {
  BlackCatSvg,
  KonohaSwirlSvg,
  ManaDotsSvg,
  StrawHatSvg,
  WhaleTailSvg,
} from './SubtleIcons';
import './ContactFooter.scss';

interface ContactFooterProps {
  lang: Language;
}

export function ContactFooter({ lang }: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);

  const section = UI_COPY.sections.contact;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE_LINKS.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      lang === 'pt'
        ? `Contato via Portfólio - ${name || 'Recrutador'}`
        : `Portfolio Inquiry - ${name || 'Recruiter'}`,
    );
    const body = encodeURIComponent(
      `${message}\n\n---\n${name} (${email})`,
    );
    window.location.href = `mailto:${PROFILE_LINKS.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 4000);
  };

  const whatsappText = encodeURIComponent(
    lang === 'pt'
      ? 'Olá Andreas! Vi seu portfólio e gostaria de conversar sobre uma oportunidade.'
      : 'Hi Andreas! I saw your portfolio and would like to talk about an opportunity.',
  );

  const whatsappUrl = `https://wa.me/${PROFILE_LINKS.whatsappNumber}?text=${whatsappText}`;

  return (
    <footer id="contact" className="contact-footer">
      <div className="section-container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-header__index">{section.index}</span>
            <h2 className="contact-info__title">{section.title[lang]}</h2>
            <p className="contact-info__subtitle">{section.subtitle[lang]}</p>

            <div className="contact-channels">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="channel-card channel-card--whatsapp"
              >
                <div className="channel-card__icon">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <strong>WhatsApp</strong>
                  <span>
                    {lang === 'pt'
                      ? 'Resposta rápida para conversas e entrevistas'
                      : 'Fast reply for quick chats & interviews'}
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="channel-card"
              >
                <div className="channel-card__icon">
                  <Mail size={18} />
                </div>
                <div className="channel-card__text">
                  <strong>{PROFILE_LINKS.email}</strong>
                  <span>
                    {copied
                      ? lang === 'pt'
                        ? 'E-mail copiado!'
                        : 'Email copied!'
                      : lang === 'pt'
                        ? 'Clique para copiar o endereço'
                        : 'Click to copy email address'}
                  </span>
                </div>
                <span className="channel-card__action">
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </span>
              </button>

              <a
                href={PROFILE_LINKS.instagram}
                target="_blank"
                rel="noreferrer"
                className="channel-card channel-card--instagram"
              >
                <div className="channel-card__icon">
                  <Instagram size={18} />
                </div>
                <div>
                  <strong>Instagram · @sun.developer</strong>
                  <span>
                    {lang === 'pt'
                      ? 'Bastidores, código e dia a dia como dev'
                      : 'Behind the scenes, code & daily dev life'}
                  </span>
                </div>
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="contact-name">{lang === 'pt' ? 'Seu nome' : 'Your name'}</label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'pt' ? 'Ex: Maria Silva (Tech Recruiter)' : 'e.g. Alex Morgan'}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">E-mail</label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nome@empresa.com"
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">{lang === 'pt' ? 'Mensagem' : 'Message'}</label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === 'pt'
                    ? 'Me conte sobre a vaga, time ou desafio...'
                    : 'Tell me about the role, team, or project...'
                }
              />
            </div>

            <button type="submit" className="btn btn--primary contact-form__submit">
              <Send size={16} />
              <span>
                {lang === 'pt' ? 'Enviar por E-mail' : 'Send via Email'}
              </span>
            </button>

            {sentNotice && (
              <p className="contact-form__notice">
                {lang === 'pt'
                  ? 'Abrindo seu cliente de e-mail com a mensagem pronta.'
                  : 'Opening your email client with the message ready.'}
              </p>
            )}
          </form>
        </div>

        <div className="footer-bottom">
          <p className="footer-bottom__copy">
            © {new Date().getFullYear()} Andreas Yuji Fujiki ·
            <br />
            {lang === 'pt'
              ? 'Construído com React, TypeScript & SCSS.'
              : 'Built with React, TypeScript & SCSS.'}
          </p>

          <div
            className="footer-easter-eggs"
            aria-label="Referências pessoais"
            title="Magic · One Piece · Naruto · Moby Dick · Games · Gym · Books · Servers · Black Cat"
          >
            <ManaDotsSvg />
            <StrawHatSvg className="egg-icon" />
            <KonohaSwirlSvg className="egg-icon" />
            <WhaleTailSvg className="egg-icon" />
            <Gamepad2 size={15} className="egg-icon" />
            <Dumbbell size={15} className="egg-icon" />
            <BookOpen size={14} className="egg-icon" />
            <Server size={14} className="egg-icon" />
            <BlackCatSvg className="egg-cat" />
          </div>

          <div className="footer-bottom__links">
            <a href={PROFILE_LINKS.github} target="_blank" rel="noreferrer">
              <Github size={16} />
              <span>GitHub</span>
            </a>
            <a href={PROFILE_LINKS.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
            <a href={PROFILE_LINKS.instagram} target="_blank" rel="noreferrer">
              <Instagram size={16} />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
