import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  FolderGit2,
  Image as ImageIcon,
  Layers,
  Maximize2,
} from 'lucide-react';
import { ARCHIVE_PROJECTS, FEATURED_PROJECTS, UI_COPY } from '../data/portfolioData';
import { ArchiveCategory, Language, ProjectImage } from '../types/portfolio';
import { ImageLightbox, LightboxSlide } from './ImageLightbox';
import { SpotlightPhotoPair } from './SpotlightPhotoPair';
import './ProjectsSection.scss';

interface ProjectsSectionProps {
  lang: Language;
}

type FilterOption = 'all' | ArchiveCategory;

interface ProjectCardCarouselProps {
  images: ProjectImage[];
  projectTitle: string;
  lang: Language;
}

function ProjectCardCarousel({ images, projectTitle, lang }: ProjectCardCarouselProps) {
  const [idx, setIdx] = useState(0);
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const [isMaximized, setIsMaximized] = useState(false);

  if (!images.length) return null;

  const current = images[idx];
  const hasValidImg = Boolean(current.url && !failed[current.id]);

  const goPrev = () => setIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const goNext = () => setIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  const lightboxSlides: LightboxSlide[] = images.map((img) => ({
    id: img.id,
    url: img.url,
    tag: projectTitle,
    title: img.caption[lang],
    placeholderHint: img.placeholderHint,
  }));

  return (
    <>
      <div className="project-carousel" aria-label={`Imagens de ${projectTitle}`}>
        <div className="project-carousel__stage">
          {hasValidImg ? (
            <img
              src={current.url}
              alt={current.caption[lang]}
              className="project-carousel__img"
              onError={() => setFailed((prev) => ({ ...prev, [current.id]: true }))}
            />
          ) : (
            <div className="project-carousel__placeholder">
              <ImageIcon size={20} strokeWidth={1.5} />
              <span className="project-carousel__caption">{current.caption[lang]}</span>
              <code className="project-carousel__hint">{current.placeholderHint}</code>
            </div>
          )}

          <button
            type="button"
            className="project-carousel__expand-overlay"
            onClick={() => setIsMaximized(true)}
            aria-label={lang === 'pt' ? 'Ampliar galeria em tela cheia' : 'Expand gallery fullscreen'}
          >
            <span className="project-carousel__expand-pill">
              <Maximize2 size={14} />
              <span>{lang === 'pt' ? 'Ver em tela cheia' : 'View fullscreen'}</span>
            </span>
          </button>

          <button
            type="button"
            className="project-carousel__maximize"
            onClick={() => setIsMaximized(true)}
            aria-label={lang === 'pt' ? 'Maximizar imagens' : 'Maximize images'}
            title={lang === 'pt' ? 'Maximizar' : 'Maximize'}
          >
            <Maximize2 size={14} />
          </button>

          {images.length > 1 && (
            <div className="project-carousel__controls">
              <button
                type="button"
                className="project-carousel__arrow"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label={lang === 'pt' ? 'Imagem anterior' : 'Previous image'}
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                className="project-carousel__arrow"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label={lang === 'pt' ? 'Próxima imagem' : 'Next image'}
              >
                <ChevronRight size={15} />
              </button>
            </div>
          )}
        </div>

        <div className="project-carousel__bar">
          <span className="project-carousel__bar-caption">{current.caption[lang]}</span>
          {images.length > 1 && (
            <div className="project-carousel__dots" role="tablist">
              {images.map((img, i) => (
                <button
                  key={img.id}
                  type="button"
                  role="tab"
                  aria-selected={i === idx}
                  aria-label={`${i + 1} / ${images.length}`}
                  className={`project-carousel__dot ${i === idx ? 'is-active' : ''}`}
                  onClick={() => setIdx(i)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {isMaximized && (
        <ImageLightbox
          slides={lightboxSlides}
          activeIndex={idx}
          lang={lang}
          onChangeIndex={setIdx}
          onClose={() => setIsMaximized(false)}
        />
      )}
    </>
  );
}

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [archiveFilter, setArchiveFilter] = useState<FilterOption>('all');
  const [showArchive, setShowArchive] = useState(true);

  const toggleProject = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const section = UI_COPY.sections.projects;

  const filteredArchive =
    archiveFilter === 'all'
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((p) => p.category === archiveFilter);

  const filterLabels: Record<FilterOption, { pt: string; en: string }> = {
    all: { pt: 'Todos', en: 'All' },
    freelance: { pt: 'Freelas & Real-World', en: 'Client & Real-World' },
    opensource: { pt: 'Open Source', en: 'Open Source' },
    backend: { pt: 'Backend & Desafios', en: 'Backend & Challenges' },
    foundations: { pt: 'Estudos & Extensão', en: 'Studies & Extension' },
  };

  const renderCaseCard = (project: (typeof FEATURED_PROJECTS)[number], idx: number) => {
    const isOpen = expandedIds.includes(project.id);
    return (
      <article
        key={project.id}
        className={`case-card ${isOpen ? 'is-expanded' : ''}`}
      >
        <div className="case-card__top">
          <div className="case-card__meta">
            <span className="case-card__num">0{idx + 1}</span>
            <span className="case-card__cat">{project.category[lang]}</span>
            <span className="case-card__year">{project.year}</span>
          </div>
          {project.badge && (
            <span className="case-card__badge">{project.badge[lang]}</span>
          )}
        </div>

        <h3 className="case-card__title">{project.title}</h3>
        <p className="case-card__tagline">{project.tagline[lang]}</p>

        {/* Always-visible image carousel */}
        <ProjectCardCarousel
          images={project.images}
          projectTitle={project.title}
          lang={lang}
        />

        <div className="case-card__stack">
          {project.stack.map((tech) => (
            <span key={tech} className="pill-tag">
              {tech}
            </span>
          ))}
        </div>

        {/* Descriptive texts appear below the carousel when expanded */}
        {isOpen && (
          <div className="case-card__details">
            <div className="case-detail">
              <span>{lang === 'pt' ? 'PROBLEMA' : 'PROBLEM'}</span>
              <p>{project.problem[lang]}</p>
            </div>
            <div className="case-detail">
              <span>{lang === 'pt' ? 'SOLUÇÃO & DECISÕES' : 'SOLUTION & ARCHITECTURE'}</span>
              <p>{project.solution[lang]}</p>
            </div>
            <div className="case-detail">
              <span>{lang === 'pt' ? 'RESULTADO' : 'OUTCOME'}</span>
              <p>{project.impact[lang]}</p>
            </div>
          </div>
        )}

        <div className="case-card__footer">
          <button
            type="button"
            className="case-card__toggle"
            onClick={() => toggleProject(project.id)}
          >
            <Layers size={15} />
            <span>
              {isOpen
                ? lang === 'pt'
                  ? 'Ocultar detalhes'
                  : 'Hide details'
                : lang === 'pt'
                  ? 'Ver detalhes'
                  : 'View details'}
            </span>
            {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>

          <div className="case-card__links">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="case-card__ext"
            >
              <span>GitHub</span>
              <ArrowUpRight size={15} />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="case-card__ext"
              >
                <span>Repo 2</span>
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <section id="projects" className="section projects">
      <div className="section-container">
        <header className="section-header">
          <span className="section-header__index">{section.index}</span>
          <h2 className="section-header__title">{section.title[lang]}</h2>
          <p className="section-header__subtitle">{section.subtitle[lang]}</p>
        </header>

        {/* Mobile linear order */}
        <div className="featured-grid featured-grid--mobile">
          {FEATURED_PROJECTS.map((project, idx) => renderCaseCard(project, idx))}
        </div>

        {/* Desktop independent masonry columns (no empty row gaps when expanding) */}
        <div className="featured-masonry">
          <div className="featured-masonry__col">
            {FEATURED_PROJECTS.map((project, idx) =>
              idx % 2 === 0 ? renderCaseCard(project, idx) : null,
            )}
          </div>
          <div className="featured-masonry__col">
            {FEATURED_PROJECTS.map((project, idx) =>
              idx % 2 === 1 ? renderCaseCard(project, idx) : null,
            )}
          </div>
        </div>

        {/* Layer 2: Collapsible Full Archive */}
        <div className="archive-panel">
          <div className="archive-panel__header">
            <div>
              <h3 className="archive-panel__title">
                <FolderGit2 size={18} />
                <span>{section.archiveTitle[lang]}</span>
                <span className="archive-panel__count">{ARCHIVE_PROJECTS.length}</span>
              </h3>
              <p className="archive-panel__subtitle">{section.archiveSubtitle[lang]}</p>
            </div>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => setShowArchive((prev) => !prev)}
            >
              <span>
                {showArchive
                  ? lang === 'pt'
                    ? 'Recolher arquivo'
                    : 'Collapse archive'
                  : lang === 'pt'
                    ? 'Explorar outros projetos'
                    : 'Explore more projects'}
              </span>
              {showArchive ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>

          {showArchive && (
            <div className="archive-panel__body">
              <div className="archive-filters" role="tablist">
                {(Object.keys(filterLabels) as FilterOption[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={archiveFilter === key}
                    className={`archive-filter ${archiveFilter === key ? 'is-active' : ''}`}
                    onClick={() => setArchiveFilter(key)}
                  >
                    {filterLabels[key][lang]}
                  </button>
                ))}
              </div>

              <div className="archive-grid">
                {filteredArchive.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="archive-item"
                  >
                    <div className="archive-item__top">
                      <strong>{item.name}</strong>
                      <ArrowUpRight size={15} className="archive-item__arrow" />
                    </div>
                    <p className="archive-item__desc">{item.description[lang]}</p>
                    <div className="archive-item__stack">
                      {item.stack.map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 2 side-by-side spotlight photos after Full Archive & Lab */}
        <SpotlightPhotoPair photos={UI_COPY.archiveSpotlightPhotos} lang={lang} />
      </div>
    </section>
  );
}
