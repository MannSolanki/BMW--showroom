import React, { useEffect, useMemo, useRef, useState } from 'react';
import { evolutionEvents } from '@/data/evolutionTimeline';
import { useInView } from '@/hooks/useInView';
import { handleCarImageError } from '@/utils/carImage';
import styles from './Timeline.module.css';

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const hexToRgba = (hex: string, alpha: number) => {
  const normalized = hex.replace('#', '');
  const pairs = normalized.length === 3
    ? normalized.split('').map((char) => `${char}${char}`)
    : normalized.match(/.{1,2}/g);

  if (!pairs || pairs.length !== 3) return `rgba(0, 174, 239, ${alpha})`;

  const [red, green, blue] = pairs.map((pair) => Number.parseInt(pair, 16));
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
};

interface TimelineCardProps {
  index: number;
  progress: number;
  active: boolean;
  cardRef: (node: HTMLElement | null) => void;
}

const TimelineCard: React.FC<TimelineCardProps> = ({ index, progress, active, cardRef }) => {
  const event = evolutionEvents[index];
  const threshold = index / Math.max(evolutionEvents.length - 1, 1);
  const visible = progress >= threshold * 0.88;
  const accentStyle = {
    '--accent': event.accent,
    '--accent-soft': hexToRgba(event.accent, 0.22),
    '--accent-mid': hexToRgba(event.accent, 0.3),
    '--accent-strong': hexToRgba(event.accent, 0.48),
    '--accent-glow': hexToRgba(event.accent, 0.22),
  } as React.CSSProperties;

  return (
    <article
      ref={cardRef}
      className={`${styles.card} ${visible ? styles.cardVisible : ''} ${active ? styles.cardActive : ''}`}
      style={accentStyle}
      aria-label={`${event.year}: ${event.title}`}
      aria-current={active ? 'true' : undefined}
    >
      <div className={styles.cardGlow} aria-hidden="true" />
      <span className={styles.year}>{event.year}</span>

      <div className={styles.imageStage}>
        <img
          src={event.image}
          alt={event.imageAlt}
          className={styles.image}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={handleCarImageError}
        />
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{event.title}</h3>
      </div>
    </article>
  );
};

export const Timeline: React.FC = () => {
  const { ref: headerRef, inView: headerInView } = useInView<HTMLDivElement>({ threshold: 0.25 });
  const sectionRef = useRef<HTMLElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [desktopMode, setDesktopMode] = useState(false);
  const [progress, setProgress] = useState(0);
  const [sectionHeight, setSectionHeight] = useState<number>();
  const [overflowX, setOverflowX] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeEvent = useMemo(() => evolutionEvents[activeIndex] ?? evolutionEvents[0], [activeIndex]);

  useEffect(() => {
    const measure = () => {
      const isDesktop = window.innerWidth >= 960;
      const viewport = viewportRef.current;
      const rail = railRef.current;
      setDesktopMode(isDesktop);

      if (!isDesktop || !viewport || !rail) {
        setSectionHeight(undefined);
        setOverflowX(0);
        return;
      }

      const overflow = Math.max(rail.scrollWidth - viewport.clientWidth, 0);
      setOverflowX(overflow);
      setSectionHeight(window.innerHeight + overflow + 180);
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    let frame = 0;

    const resolveActiveIndex = (nextProgress: number) => {
      const cards = cardRefs.current.filter((card): card is HTMLElement => card !== null);
      if (!cards.length) return;

      if (desktopMode && viewportRef.current && railRef.current) {
        const gap = Number.parseFloat(window.getComputedStyle(railRef.current).gap || '0');
        const cardWidth = cards[0].offsetWidth;
        const viewportCenter = nextProgress * overflowX + viewportRef.current.clientWidth / 2;

        let nextIndex = 0;
        let nearestDistance = Number.POSITIVE_INFINITY;

        cards.forEach((card, index) => {
          const cardCenter = index * (cardWidth + gap) + card.offsetWidth / 2;
          const distance = Math.abs(cardCenter - viewportCenter);

          if (distance < nearestDistance) {
            nearestDistance = distance;
            nextIndex = index;
          }
        });

        setActiveIndex(nextIndex);
        return;
      }

      const targetY = window.innerHeight * 0.45;
      let nextIndex = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const distance = Math.abs(centerY - targetY);

        if (distance < nearestDistance) {
          nearestDistance = distance;
          nextIndex = index;
        }
      });

      setActiveIndex(nextIndex);
    };

    const updateProgress = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;

        if (desktopMode && scrollAreaRef.current && sectionHeight) {
          const rect = scrollAreaRef.current.getBoundingClientRect();
          const travel = Math.max(sectionHeight - window.innerHeight, 1);
          const nextProgress = clamp(-rect.top / travel, 0, 1);
          setProgress(nextProgress);
          resolveActiveIndex(nextProgress);
          return;
        }

        if (sectionRef.current) {
          const rect = sectionRef.current.getBoundingClientRect();
          const travel = Math.max(rect.height - window.innerHeight * 0.35, 1);
          const nextProgress = clamp((window.innerHeight * 0.8 - rect.top) / travel, 0, 1);
          setProgress(nextProgress);
          resolveActiveIndex(nextProgress);
        }
      });
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [desktopMode, overflowX, sectionHeight]);

  return (
    <section id="heritage" ref={sectionRef} className={styles.section} aria-label="Evolution of BMW timeline">
      <div className={styles.backgroundGlow} aria-hidden="true" />

      <div className="section-container">
        <div ref={headerRef} className={`${styles.header} ${headerInView ? styles.headerVisible : ''}`}>
          <div className={styles.sectionLabel}>BMW Heritage</div>
          <div className={styles.headerRow}>
            <div>
              <h2 className={styles.sectionTitle}>Evolution of BMW</h2>
              <p className={styles.sectionIntro}>
                Six defining milestones, from aircraft engineering roots to the electric performance age.
              </p>
            </div>
            <p className={styles.scrollHint}>
              {desktopMode ? 'Scroll to move through the timeline' : 'Vertical timeline on mobile'}
            </p>
          </div>
        </div>
      </div>

      <div
        ref={scrollAreaRef}
        className={`${styles.scrollArea} ${desktopMode ? styles.scrollAreaDesktop : ''}`}
        style={desktopMode && sectionHeight ? { height: `${sectionHeight}px` } : undefined}
      >
        <div className={`${styles.stickyFrame} ${desktopMode ? styles.stickyFrameDesktop : ''}`}>
          <div className="section-container">
            <div ref={viewportRef} className={styles.viewport}>
              <div className={styles.lineShell} aria-hidden="true">
                <div className={styles.lineBase} />
                <div className={styles.lineGlow} style={{ '--timeline-progress': progress } as React.CSSProperties} />
              </div>

              <div
                ref={railRef}
                className={styles.rail}
                style={
                  desktopMode
                    ? ({ transform: `translate3d(-${progress * overflowX}px, 0, 0)` } as React.CSSProperties)
                    : undefined
                }
              >
                {evolutionEvents.map((event, index) => (
                  <TimelineCard
                    key={event.year}
                    index={index}
                    progress={progress}
                    active={activeIndex === index}
                    cardRef={(node) => {
                      cardRefs.current[index] = node;
                    }}
                  />
                ))}
              </div>
            </div>

            <div className={styles.descriptionPanel} aria-live="polite" aria-atomic="true">
              <div key={activeEvent.year} className={styles.descriptionContent}>
                <p className={styles.descriptionEyebrow}>{activeEvent.year}</p>
                <h3 id="timeline-title" className={styles.descriptionTitle}>
                  {activeEvent.title}
                </h3>
                <p id="timeline-text" className={styles.descriptionText}>
                  {activeEvent.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
