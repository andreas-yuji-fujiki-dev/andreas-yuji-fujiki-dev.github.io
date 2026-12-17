import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { UI_COPY } from '../data/portfolioData';
import { Language } from '../types/portfolio';
import { ThemeMode } from '../App';
import './Navbar.scss';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
}

const SECTION_IDS = [
  'projects',
  'experience',
  'skills',
  'education',
  'books',
  'gallery',
  'contact',
];

export function Navbar({ lang, onChangeLang, theme, onChangeTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const navItems = [
    { id: 'projects', href: '#projects', label: UI_COPY.nav.projects[lang] },
    { id: 'experience', href: '#experience', label: UI_COPY.nav.experience[lang] },
    { id: 'skills', href: '#skills', label: UI_COPY.nav.skills[lang] },
    { id: 'education', href: '#education', label: UI_COPY.nav.education[lang] },
    { id: 'books', href: '#books', label: UI_COPY.nav.books[lang] },
    { id: 'gallery', href: '#gallery', label: UI_COPY.nav.gallery[lang] },
    { id: 'contact', href: '#contact', label: UI_COPY.nav.contact[lang] },
  ];

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If near the very bottom of the page, highlight Contact
      if (scrollY + viewportHeight >= docHeight - 60) {
        setActiveSection('contact');
        return;
      }

      const triggerLine = 140;
      let current = '';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateActiveSection();
        rafId = 0;
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a href="#top" className="navbar__brand">
          <span className="navbar__brand-text">
            andreas<strong>.dev</strong>
            <span className="navbar__cursor" aria-hidden="true">
              _
            </span>
          </span>
        </a>

        <nav className="navbar__links" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`navbar__link ${activeSection === item.id ? 'is-active' : ''}`}
              aria-current={activeSection === item.id ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <div className="segmented-toggle" role="group" aria-label="Selecionar idioma">
            <button
              type="button"
              className={`segmented-toggle__btn ${lang === 'pt' ? 'is-active' : ''}`}
              onClick={() => onChangeLang('pt')}
            >
              PT
            </button>
            <button
              type="button"
              className={`segmented-toggle__btn ${lang === 'en' ? 'is-active' : ''}`}
              onClick={() => onChangeLang('en')}
            >
              EN
            </button>
          </div>

          <div
            className="segmented-toggle"
            role="group"
            aria-label={lang === 'pt' ? 'Alternar tema' : 'Switch theme'}
          >
            <button
              type="button"
              className={`segmented-toggle__btn segmented-toggle__btn--icon ${theme === 'light' ? 'is-active' : ''}`}
              onClick={() => onChangeTheme('light')}
              aria-label={lang === 'pt' ? 'Tema claro' : 'Light theme'}
              title={lang === 'pt' ? 'Tema claro' : 'Light theme'}
            >
              <Sun size={14} />
            </button>
            <button
              type="button"
              className={`segmented-toggle__btn segmented-toggle__btn--icon ${theme === 'dark' ? 'is-active' : ''}`}
              onClick={() => onChangeTheme('dark')}
              aria-label={lang === 'pt' ? 'Tema escuro' : 'Dark theme'}
              title={lang === 'pt' ? 'Tema escuro' : 'Dark theme'}
            >
              <Moon size={14} />
            </button>
          </div>

          <button
            type="button"
            className="navbar__mobile-trigger"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile-drawer">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`navbar__mobile-link ${activeSection === item.id ? 'is-active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
