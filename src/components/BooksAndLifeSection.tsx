import { useState } from 'react';
import {
  BookOpen,
  Dumbbell,
  Flame,
  Gamepad2,
  Server,
  Sparkles,
  Target,
  Utensils,
} from 'lucide-react';
import { BOOKS, INTERESTS, UI_COPY } from '../data/portfolioData';
import { BookCategory, Language } from '../types/portfolio';
import {
  KonohaSwirlSvg,
  ManaDotsSvg,
  ServerLedsSvg,
  StrawHatSvg,
  WhaleTailSvg,
} from './SubtleIcons';
import { SpotlightPhotoPair } from './SpotlightPhotoPair';
import './BooksAndLifeSection.scss';

interface BooksAndLifeSectionProps {
  lang: Language;
}

type BookFilter = 'all' | BookCategory;

const INTEREST_ICONS = {
  sparkles: Sparkles,
  flame: Flame,
  dumbbell: Dumbbell,
  utensils: Utensils,
  server: Server,
  target: Target,
  gamepad: Gamepad2,
};

export function BooksAndLifeSection({ lang }: BooksAndLifeSectionProps) {
  const [bookFilter, setBookFilter] = useState<BookFilter>('all');
  const section = UI_COPY.sections.books;

  const filteredBooks =
    bookFilter === 'all' ? BOOKS : BOOKS.filter((b) => b.category === bookFilter);

  const techCount = BOOKS.filter((b) => b.category === 'tech').length;
  const cultureCount = BOOKS.filter((b) => b.category === 'culture').length;

  return (
    <section id="books" className="section books-life">
      <div className="section-container">
        <header className="section-header">
          <span className="section-header__index">{section.index}</span>
          <h2 className="section-header__title">{section.title[lang]}</h2>
          <p className="section-header__subtitle">{section.subtitle[lang]}</p>
        </header>

        {/* Bookshelf with filter */}
        <div className="bookshelf">
          <div className="bookshelf__toolbar">
            <div className="bookshelf__title">
              <BookOpen size={18} className="bookshelf__icon" />
              <h3>{lang === 'pt' ? 'Livros que li' : 'Books I’ve Read'}</h3>
              <span className="bookshelf__count">{BOOKS.length}</span>
            </div>

            <div className="bookshelf__filters" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={bookFilter === 'all'}
                className={`book-tab ${bookFilter === 'all' ? 'is-active' : ''}`}
                onClick={() => setBookFilter('all')}
              >
                {lang === 'pt' ? `Todos (${BOOKS.length})` : `All (${BOOKS.length})`}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={bookFilter === 'tech'}
                className={`book-tab ${bookFilter === 'tech' ? 'is-active' : ''}`}
                onClick={() => setBookFilter('tech')}
              >
                {lang === 'pt' ? `Técnicos (${techCount})` : `Technical (${techCount})`}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={bookFilter === 'culture'}
                className={`book-tab ${bookFilter === 'culture' ? 'is-active' : ''}`}
                onClick={() => setBookFilter('culture')}
              >
                {lang === 'pt'
                  ? `Cultura Geral & Estratégia (${cultureCount})`
                  : `Culture & Strategy (${cultureCount})`}
              </button>
            </div>
          </div>

          <div className="books-grid">
            {filteredBooks.map((book) => {
              const isMobyDick = book.id === 'moby-dick';
              return (
                <article
                  key={book.id}
                  className={`book-card ${isMobyDick ? 'book-card--moby' : ''}`}
                >
                  <div className="book-card__head">
                    <span className={`book-badge book-badge--${book.category}`}>
                      {book.category === 'tech'
                        ? lang === 'pt'
                          ? 'Técnico'
                          : 'Tech'
                        : lang === 'pt'
                          ? 'Cultura & Estratégia'
                          : 'Culture & Strategy'}
                    </span>
                    {isMobyDick ? (
                      <WhaleTailSvg className="book-card__motif" />
                    ) : (
                      <BookOpen size={13} className="book-card__mini-book" aria-hidden="true" />
                    )}
                  </div>
                  <h4 className="book-card__title">{book.title}</h4>
                  <span className="book-card__author">{book.author}</span>
                  <p className="book-card__takeaway">{book.takeaway[lang]}</p>
                </article>
              );
            })}
          </div>
        </div>

        {/* 2 side-by-side spotlight photos after Bookshelf */}
        <div className="books-photos-wrap">
          <SpotlightPhotoPair photos={UI_COPY.booksSpotlightPhotos} lang={lang} />
        </div>

        {/* Beyond the Terminal - Personal Interests & Long-Term Goal Bento */}
        <div className="life-block">
          <div className="life-block__head">
            <h3>{lang === 'pt' ? 'Fora do Terminal' : 'Beyond the Terminal'}</h3>
            <p>
              {lang === 'pt'
                ? 'O que me diverte, mantém minha cabeça afiada e guia minha visão de futuro.'
                : 'What keeps me sharp, creative, and grounded outside of work.'}
            </p>
          </div>

          <div className="bento-grid">
            {INTERESTS.map((item) => {
              const Icon = INTEREST_ICONS[item.icon];
              return (
                <article
                  key={item.id}
                  className={`bento-card ${item.accent ? 'bento-card--accent' : ''} ${item.wide ? 'bento-card--wide' : ''}`}
                >
                  <div className="bento-card__top">
                    <span className="bento-card__icon">
                      <Icon size={18} />
                    </span>

                    <div className="bento-card__right-meta">
                      {item.id === 'mtg' && <ManaDotsSvg />}
                      {item.id === 'anime' && (
                        <span className="bento-card__anime-marks">
                          <StrawHatSvg className="subtle-motif" />
                          <KonohaSwirlSvg className="subtle-motif" />
                        </span>
                      )}
                      {item.id === 'homelab' && <ServerLedsSvg />}
                      <span className="bento-card__tag">{item.tag[lang]}</span>
                    </div>
                  </div>
                  <h4 className="bento-card__title">{item.title[lang]}</h4>
                  <p className="bento-card__desc">{item.description[lang]}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
