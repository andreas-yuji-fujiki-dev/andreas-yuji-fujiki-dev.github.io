import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ImpactStrip } from './components/ImpactStrip';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { BooksAndLifeSection } from './components/BooksAndLifeSection';
import { GalleryCarousel } from './components/GalleryCarousel';
import { ContactFooter } from './components/ContactFooter';
import { FloatingDock } from './components/FloatingDock';
import { Language } from './types/portfolio';

export type ThemeMode = 'light' | 'dark';

function detectInitialLanguage(): Language {
  const saved = localStorage.getItem('portfolio-lang');
  if (saved === 'pt' || saved === 'en') {
    return saved;
  }

  const locales =
    typeof navigator !== 'undefined'
      ? [...(navigator.languages ?? []), navigator.language].filter(Boolean)
      : [];

  const prefersPortuguese = locales.some((locale) =>
    locale.toLowerCase().startsWith('pt'),
  );

  return prefersPortuguese ? 'pt' : 'en';
}

function detectInitialTheme(): ThemeMode {
  const saved = localStorage.getItem('portfolio-theme');
  if (saved === 'light' || saved === 'dark') {
    return saved;
  }

  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }

  return 'light';
}

export function App() {
  const [lang, setLang] = useState<Language>(detectInitialLanguage);
  const [theme, setTheme] = useState<ThemeMode>(detectInitialTheme);
  const [hasManualTheme, setHasManualTheme] = useState<boolean>(
    () => localStorage.getItem('portfolio-theme') !== null,
  );

  const handleChangeLang = (nextLang: Language) => {
    setLang(nextLang);
    localStorage.setItem('portfolio-lang', nextLang);
  };

  const handleChangeTheme = (nextTheme: ThemeMode) => {
    setTheme(nextTheme);
    setHasManualTheme(true);
    localStorage.setItem('portfolio-theme', nextTheme);
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (hasManualTheme || typeof window === 'undefined') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = (e: MediaQueryListEvent) => {
      setTheme(e.matches ? 'dark' : 'light');
    };
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [hasManualTheme]);

  return (
    <div className="app">
      <Navbar
        lang={lang}
        onChangeLang={handleChangeLang}
        theme={theme}
        onChangeTheme={handleChangeTheme}
      />
      <main>
        <Hero lang={lang} />
        <ImpactStrip lang={lang} />
        <ProjectsSection lang={lang} />
        <ExperienceSection lang={lang} />
        <SkillsSection lang={lang} />
        <EducationSection lang={lang} />
        <BooksAndLifeSection lang={lang} />
        <GalleryCarousel lang={lang} />
      </main>
      <ContactFooter lang={lang} />
      <FloatingDock lang={lang} />
    </div>
  );
}

export default App;
