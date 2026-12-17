import { useEffect, useState } from 'react';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE_LINKS } from '../data/portfolioData';
import { Language } from '../types/portfolio';
import './FloatingDock.scss';

interface FloatingDockProps {
  lang: Language;
}

export function FloatingDock({ lang }: FloatingDockProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('top');
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.08 },
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      className={`floating-dock ${visible ? 'is-visible' : ''}`}
      aria-label={lang === 'pt' ? 'Ações rápidas' : 'Quick actions'}
    >
      <a
        href={PROFILE_LINKS.cvUrl}
        download
        className="floating-dock__btn floating-dock__btn--primary"
        aria-label={lang === 'pt' ? 'Baixar CV' : 'Download CV'}
        data-tooltip={lang === 'pt' ? 'Baixar CV' : 'Download CV'}
      >
        <Download size={16} />
      </a>

      <a
        href="#contact"
        className="floating-dock__btn"
        aria-label={lang === 'pt' ? 'Contato' : 'Contact'}
        data-tooltip={lang === 'pt' ? 'Contato' : 'Contact'}
      >
        <Mail size={16} />
      </a>

      <a
        href={PROFILE_LINKS.github}
        target="_blank"
        rel="noreferrer"
        className="floating-dock__btn"
        aria-label="GitHub"
        data-tooltip="GitHub"
      >
        <Github size={16} />
      </a>

      <a
        href={PROFILE_LINKS.linkedin}
        target="_blank"
        rel="noreferrer"
        className="floating-dock__btn"
        aria-label="LinkedIn"
        data-tooltip="LinkedIn"
      >
        <Linkedin size={16} />
      </a>
    </aside>
  );
}
