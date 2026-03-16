import React from 'react';
import { evolutionEvents } from '@/data/evolutionTimeline';
import { useInView } from '@/hooks/useInView';
import { handleCarImageError } from '@/utils/carImage';
import styles from './EvolutionPage.module.css';

const heroImage = evolutionEvents[0].image;

const navLinks = [
  { href: '#overview', label: 'Overview' },
  { href: '#timeline', label: 'Timeline' },
  { href: '/', label: 'Back Home' },
];

const TimelineItem: React.FC<{ index: number }> = ({ index }) => {
  const event = evolutionEvents[index];
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.25, rootMargin: '0px 0px -10% 0px' });

  return (
    <article ref={ref} className={`${styles.card} ${inView ? styles.cardVisible : ''}`}>
      <div className={styles.cardFrame}>
        <span className={styles.year}>{event.year}</span>
        <div className={styles.imageWrap}>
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
          <p className={styles.cardDescription}>{event.description}</p>
        </div>
      </div>
    </article>
  );
};

export const EvolutionPage: React.FC = () => {
  const { ref: heroRef, inView: heroVisible } = useInView<HTMLDivElement>({ threshold: 0.2 });
  const { ref: headerRef, inView: headerVisible } = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <div className={styles.pageShell}>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className={styles.header}>
        <div className={`${styles.headerInner} section-container`}>
          <a href="/" className={styles.logo} aria-label="BMW Motion homepage">
            <span className={styles.logoB}>B</span>
            <span className={styles.logoM}>M</span>
            <span className={styles.logoW}>W</span>
            <span className={styles.logoWordmark}>Motion</span>
          </a>

          <nav className={styles.nav} aria-label="Evolution page navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={styles.navLink}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main-content" className={styles.main}>
        <section id="overview" className={styles.hero}>
          <div
            className={styles.heroMedia}
            style={{ backgroundImage: `linear-gradient(90deg, rgba(7, 11, 22, 0.88), rgba(7, 11, 22, 0.45)), url(${heroImage})` }}
            aria-hidden="true"
          />
          <div className={styles.heroOverlay} aria-hidden="true" />

          <div className="section-container">
            <div ref={heroRef} className={`${styles.heroContent} ${heroVisible ? styles.heroContentVisible : ''}`}>
              <p className={styles.eyebrow}>Heritage Story</p>
              <h1 className={styles.title}>Evolution of BMW</h1>
              <p className={styles.subtitle}>From aircraft engines to the ultimate driving machines</p>
              <p className={styles.description}>
                BMW, short for Bayerische Motoren Werke, was founded in Germany in 1916. The company originally
                produced aircraft engines before entering the automobile industry. Over time, BMW evolved into one of
                the worlds most recognized luxury and performance car manufacturers. Today, the brand is known for
                innovation, engineering excellence, and driving performance.
              </p>

              <div className={styles.actions}>
                <a href="#timeline" className={styles.primaryButton}>
                  Explore Timeline
                </a>
                <a href="/" className={styles.secondaryButton}>
                  BMW Motion Home
                </a>
              </div>

              <div className={styles.metaRow}>
                <span>Est. 1916</span>
                <span>Munich, Germany</span>
                <span>Performance and Innovation</span>
              </div>
            </div>
          </div>
        </section>

        <section id="timeline" className={styles.timelineSection}>
          <div className="section-container">
            <div ref={headerRef} className={`${styles.timelineHeader} ${headerVisible ? styles.timelineHeaderVisible : ''}`}>
              <p className={styles.sectionLabel}>History Timeline</p>
              <h2 className={styles.sectionTitle}>A Century of Engineering Evolution</h2>
              <p className={styles.sectionDescription}>
                Explore the moments that transformed BMW from an aircraft engine builder into a benchmark for luxury,
                motorsport, and electrified mobility.
              </p>
            </div>

            <div className={styles.timelineViewport}>
              <div className={styles.timelineLine} aria-hidden="true" />
              <div className={styles.timelineGlow} aria-hidden="true" />
              <div className={styles.timelineTrack}>
                {evolutionEvents.map((_, index) => (
                  <TimelineItem key={evolutionEvents[index].year} index={index} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.footerInner} section-container`}>
          <div>
            <p className={styles.footerLabel}>BMW Motion</p>
            <p className={styles.footerText}>A premium history page inspired by the worlds most iconic driving brand.</p>
          </div>
          <a href="/" className={styles.footerLink}>
            Return to Homepage
          </a>
        </div>
      </footer>
    </div>
  );
};
