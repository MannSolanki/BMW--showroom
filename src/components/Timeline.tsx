import React, { useState } from 'react';
import { timelineEvents } from '@/data';
import { useInView } from '@/hooks/useInView';
import type { TimelineEvent } from '@/types';
import styles from './Timeline.module.css';

const categoryColors: Record<TimelineEvent['category'], string> = {
  founding: '#111111',
  innovation: '#0066b1',
  motorsport: '#e2231a',
  design: '#7a7a7a',
  electric: '#00aeef',
};

const categoryLabels: Record<TimelineEvent['category'], string> = {
  founding: 'Founding',
  innovation: 'Innovation',
  motorsport: 'Motorsport',
  design: 'Design',
  electric: 'Electric',
};

const TimelineEntry: React.FC<{ event: TimelineEvent; index: number; side: 'left' | 'right' }> = ({
  event,
  index,
  side,
}) => {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });
  const [expanded, setExpanded] = useState(false);
  const color = categoryColors[event.category];

  return (
    <div
      ref={ref}
      className={`${styles.entry} ${styles[side]} ${inView ? styles.entryVisible : ''}`}
      style={{ transitionDelay: `${(index % 2) * 100}ms` }}
    >
      <div className={styles.dot} style={{ background: color, boxShadow: `0 0 16px ${color}40` }} aria-hidden="true" />

      <div
        className={styles.card}
        onClick={() => setExpanded((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setExpanded((value) => !value);
          }
        }}
        tabIndex={0}
        role="button"
        aria-expanded={expanded}
        aria-label={`${event.year}: ${event.title} - click to ${expanded ? 'collapse' : 'expand'}`}
      >
        <div className={styles.cardTop}>
          <div className={styles.yearWrap}>
            <span className={styles.year} style={{ color }}>
              {event.year}
            </span>
            <span className={styles.categoryTag} style={{ color, borderColor: `${color}40` }}>
              {categoryLabels[event.category]}
            </span>
          </div>
          <span className={styles.icon} style={{ color, borderColor: `${color}40` }} aria-hidden="true">
            {event.icon}
          </span>
        </div>

        <div className={styles.accentBar} style={{ background: color }} aria-hidden="true" />
        <h3 className={styles.title}>{event.title}</h3>

        <div className={`${styles.desc} ${expanded ? styles.descExpanded : ''}`}>
          <p>{event.description}</p>
        </div>

        <span className={styles.expandCue} aria-hidden="true">
          {expanded ? '-' : '+'}
        </span>
      </div>
    </div>
  );
};

export const Timeline: React.FC = () => {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section id="heritage" className={styles.section} aria-label="BMW Brand Heritage Timeline">
      <div className="section-container">
        <div ref={ref} className={`${styles.header} ${inView ? styles.headerVisible : ''}`}>
          <div className={styles.sectionLabel}>Our Heritage</div>
          <h2 className={styles.sectionTitle}>
            BUILT ON
            <br />
            LEGEND
          </h2>
          <p className={styles.sectionIntro}>
            Over a century of innovation, competition, and craftsmanship. Each milestone marks a chapter in BMW's
            automotive story.
          </p>
        </div>

        <div className={styles.timeline} role="list" aria-label="Historical milestones">
          <div className={styles.spine} aria-hidden="true" />
          {timelineEvents.map((event, index) => (
            <TimelineEntry
              key={event.year}
              event={event}
              index={index}
              side={index % 2 === 0 ? 'left' : 'right'}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
