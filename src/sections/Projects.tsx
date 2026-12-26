import { useEffect, useState } from 'react';
import { CASE_STUDIES, CaseStudy } from '../data/projects';
import './Projects.css';

interface ScreenshotItem {
  id: string;
  src: string;
  title: string;
  caption: string;
}

interface ProjectDisplayConfig {
  id: string;
  title: string;
  paragraph: string;
  metrics: { value: string; label: string }[];
  screenshots: ScreenshotItem[];
  videoUrl?: string;
  videoLabel?: string;
  mirrored?: boolean;
}

const PROJECT_DISPLAY: Record<string, ProjectDisplayConfig> = {
  'corporacion-favorita': {
    id: 'corporacion-favorita',
    title: 'Corporación Favorita',
    paragraph:
      "Every week, a grocery retailer has to decide how much of each item to put on each shelf. Too little means lost sales; too much means waste. With 4,036 items across 54 stores, one rule can't fit all. This project turns more than four years of sales history into one trusted view of when demand peaks, where the forecast falls short, and which 443 high-volume, unpredictable items planners should review first.",
    metrics: [
      { value: '54', label: 'Stores' },
      { value: '4,036', label: 'Items' },
      { value: '443', label: 'Priority items' },
    ],
    screenshots: [
      {
        id: 'fav-overview',
        src: '/projects/favorita/overview.png',
        title: 'Overview',
        caption: "The network's sales at a glance.",
      },
      {
        id: 'fav-demand',
        src: '/projects/favorita/demand-analysis.png',
        title: 'Demand Analysis',
        caption: 'When demand peaks, including Sundays and December.',
      },
      {
        id: 'fav-segmentation',
        src: '/projects/favorita/item-segmentation.png',
        title: 'Item Segmentation',
        caption: 'Which items drive volume, and which are hard to predict.',
      },
      {
        id: 'fav-forecast',
        src: '/projects/favorita/forecast-analysis.png',
        title: 'Forecast Analysis',
        caption: 'Where the current forecast misses.',
      },
      {
        id: 'fav-store',
        src: '/projects/favorita/store-profile.png',
        title: 'Store Profile',
        caption: 'How stores differ from one another.',
      },
      {
        id: 'fav-network',
        src: '/projects/favorita/network-coverage.png',
        title: 'Network Coverage',
        caption: 'Which items sell in only some stores.',
      },
    ],
    videoUrl: '/projects/favorita/agent-answering.mp4',
    videoLabel: 'Watch AI assistant demo',
    mirrored: false,
  },
  'mta-ridership': {
    id: 'mta-ridership',
    title: 'MTA Subway Ridership',
    paragraph:
      'After COVID, past ridership patterns were no longer a safe guide for planning. This project brings years of hourly subway data into one view of recovery, seasonal demand and the busiest stations, with a seven-day forecast to help planners look ahead.',
    metrics: [
      { value: '224M+', label: 'Hourly rows' },
      { value: '428', label: 'Stations' },
      { value: '70%', label: 'Recovery vs. pre-COVID' },
    ],
    screenshots: [
      {
        id: 'mta-overview',
        src: '/projects/mta/overview.jpg',
        title: 'Overview',
        caption: 'How much ridership there is and how it changes.',
      },
      {
        id: 'mta-covid',
        src: '/projects/mta/covid-analysis.jpg',
        title: 'COVID Impact',
        caption: 'How far ridership has recovered.',
      },
      {
        id: 'mta-seasonal',
        src: '/projects/mta/seasonal-trend.jpg',
        title: 'Seasonal Trends',
        caption: 'How demand shifts across months, days and holidays.',
      },
      {
        id: 'mta-geo',
        src: '/projects/mta/geoanalysis.jpg',
        title: 'Geographic Analysis',
        caption: 'Where ridership is concentrated.',
      },
    ],
    mirrored: true,
  },
};

interface LightboxState {
  type: 'image' | 'video';
  src: string;
  title: string;
}

export default function Projects() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <section id="projects" className="projects section section-dark">
      <div className="container">
        <span className="section-label reveal-item" style={{ color: 'var(--mint)' }}>
          Case Studies
        </span>
        <h2
          className="display-md reveal-item"
          style={{ color: 'white', marginBottom: '3.5rem', maxWidth: 600 }}
        >
          Selected analysis projects.
        </h2>

        <div className="projects__list">
          {CASE_STUDIES.map((study, index) => {
            const display = PROJECT_DISPLAY[study.id];
            if (!display) return null;
            return (
              <ProjectSplitRow
                key={study.id}
                study={study}
                display={display}
                index={index}
                onOpenLightbox={setLightbox}
              />
            );
          })}
        </div>
      </div>

      {lightbox && (
        <div
          className="projects__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div
            className="projects__lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="projects__lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label="Close preview"
            >
              ×
            </button>

            {lightbox.type === 'image' ? (
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="projects__lightbox-media"
              />
            ) : (
              <video
                src={lightbox.src}
                controls
                autoPlay
                playsInline
                className="projects__lightbox-media"
              >
                Your browser does not support HTML5 video playback.
              </video>
            )}

            <p className="projects__lightbox-title font-mono">{lightbox.title}</p>
          </div>
        </div>
      )}
    </section>
  );
}

function ProjectSplitRow({
  study,
  display,
  index,
  onOpenLightbox,
}: {
  study: CaseStudy;
  display: ProjectDisplayConfig;
  index: number;
  onOpenLightbox: (state: LightboxState) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = display.screenshots[activeIndex] ?? display.screenshots[0];

  return (
    <article
      className={`projects__split reveal-item ${
        display.mirrored ? 'projects__split--mirrored' : ''
      }`}
      style={{ '--reveal-delay': `${index * 0.08}s` } as React.CSSProperties}
    >
      {/* Text Column (40%) */}
      <div className="projects__text">
        <h3 className="projects__title">{display.title}</h3>
        <p className="projects__summary">{display.paragraph}</p>

        <div className="projects__metrics">
          {display.metrics.map((metric) => (
            <div key={metric.label} className="projects__metric">
              <span className="projects__metric-value">{metric.value}</span>
              <span className="projects__metric-label font-mono">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        <div className="projects__tools">
          {study.tools.map((tool) => (
            <span key={tool} className="projects__tool-tag font-mono">
              {tool}
            </span>
          ))}
        </div>

        {display.videoUrl && (
          <div className="projects__links">
            <a
              href={display.videoUrl}
              className="projects__link projects__link--live"
              onClick={(e) => {
                e.preventDefault();
                onOpenLightbox({
                  type: 'video',
                  src: display.videoUrl!,
                  title: `${display.title} — AI assistant demo`,
                });
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
              <span>{display.videoLabel}</span>
            </a>
          </div>
        )}
      </div>

      {/* Media Column (60%) */}
      {activeImage && (
        <div className="projects__gallery">
          <button
            type="button"
            className="projects__main-shot"
            onClick={() =>
              onOpenLightbox({
                type: 'image',
                src: activeImage.src,
                title: `${activeImage.title}: ${activeImage.caption}`,
              })
            }
            aria-label={`Open full preview of ${activeImage.title}`}
          >
            <img
              src={activeImage.src}
              alt={`${display.title} — ${activeImage.title}`}
              className="projects__main-img"
            />
          </button>

          <p className="projects__caption" aria-live="polite">
            <span className="projects__caption-label">{activeImage.title}:</span>{' '}
            {activeImage.caption}
          </p>

          {display.screenshots.length > 1 && (
            <div
              className="projects__thumbs"
              role="tablist"
              aria-label={`${display.title} screenshots`}
            >
              {display.screenshots.map((item, i) => {
                const isActive = i === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`projects__thumb ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Show ${item.title}`}
                    title={item.title}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      className="projects__thumb-img"
                      loading="lazy"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
