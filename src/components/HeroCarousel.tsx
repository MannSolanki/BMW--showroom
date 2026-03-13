import React, { useCallback, useEffect, useRef, useState } from 'react';
import { carModels, heroSlides } from '@/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { handleCarImageError } from '@/utils/carImage';
import { CarSilhouette } from './CarSilhouette';
import styles from './HeroCarousel.module.css';

const SLIDE_DURATION = 6000;
const heroImages = carModels.slice(0, heroSlides.length).map((model) => model.mainImage);

export const HeroCarousel: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [entered, setEntered] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval>>();
  const prefersReducedMotion = useReducedMotion();

  const total = heroSlides.length;

  const goTo = useCallback((index: number) => {
    setCurrent((index + total) % total);
  }, [total]);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    timerRef.current = setInterval(next, SLIDE_DURATION);
    return () => clearInterval(timerRef.current);
  }, [next, paused, prefersReducedMotion]);

  useEffect(() => {
    const timeout = setTimeout(() => setEntered(true), 100);
    return () => clearTimeout(timeout);
  }, []);

  const slide = heroSlides[current];
  const image = heroImages[current];

  return (
    <section
      id="hero"
      className={styles.hero}
      aria-label={`Hero carousel - Slide ${current + 1} of ${total}`}
      aria-roledescription="carousel"
    >
      <div className={styles.bgBase} />
      <div className={styles.bgGlow} style={{ background: slide.bgGradient }} aria-hidden="true" />
      <div className={styles.grid} aria-hidden="true" />
      <canvas className={styles.particles} id="heroCanvas" aria-hidden="true" />

      <div className={styles.roundel} aria-hidden="true">
        <svg viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="36" stroke="currentColor" strokeWidth="0.8" />
          <line x1="50" y1="2" x2="50" y2="98" stroke="currentColor" strokeWidth="0.8" />
          <line x1="2" y1="50" x2="98" y2="50" stroke="currentColor" strokeWidth="0.8" />
        </svg>
      </div>

      <div className={styles.carWrap} aria-hidden="true">
        {image ? (
          <img
            src={image}
            alt=""
            className={styles.carImage}
            referrerPolicy="no-referrer"
            onError={handleCarImageError}
          />
        ) : (
          <CarSilhouette color={slide.accentColor} className={styles.carSvg} aria-hidden />
        )}
      </div>

      <div className={`${styles.content} ${entered ? styles.contentVisible : ''}`}>
        <p className={styles.eyebrow} aria-hidden="true">
          Est. 1916 · Munich, Germany · The Ultimate Driving Machine
        </p>

        <h1 className={styles.title} key={current} aria-live="polite" aria-atomic="true">
          {slide.headline.split('\n').map((line, index) => (
            <span
              key={`${line}-${index}`}
              className={`${styles.titleLine} ${index === 1 ? styles.titleOutline : ''} ${index === 2 ? styles.titleAccent : ''}`}
              style={{ animationDelay: `${index * 0.12}s` }}
            >
              {line}
            </span>
          ))}
        </h1>

        <p className={styles.subheadline} key={`sub-${current}`}>
          {slide.subheadline}
        </p>

        <div className={styles.actions}>
          <button
            className={`bmw-stripe-host ${styles.btnPrimary}`}
            onClick={() => document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' })}
            aria-label={`${slide.cta} - Explore models`}
          >
            <span className="bmw-stripe bmw-stripe-bottom" aria-hidden="true" />
            {slide.cta}
          </button>
          <button
            className={`bmw-stripe-host ${styles.btnSecondary}`}
            onClick={() => document.querySelector('#heritage')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="bmw-stripe bmw-stripe-bottom" aria-hidden="true" />
            {slide.ctaSecondary ?? 'Our Heritage'}
          </button>
        </div>
      </div>

      <div className={styles.controls} role="group" aria-label="Carousel controls">
        <button className={`${styles.arrowBtn} ${styles.arrowPrev}`} onClick={prev} aria-label="Previous slide">
          &larr;
        </button>
        <button className={`${styles.arrowBtn} ${styles.arrowNext}`} onClick={next} aria-label="Next slide">
          &rarr;
        </button>

        <div className={styles.dots} role="tablist" aria-label="Slide indicators">
          {heroSlides.map((item, index) => (
            <button
              key={item.id}
              role="tab"
              aria-selected={index === current}
              aria-label={`Go to slide ${index + 1}`}
              className={`${styles.dot} ${index === current ? styles.dotActive : ''}`}
              onClick={() => goTo(index)}
            >
              <span className={styles.dotFill} />
            </button>
          ))}
        </div>

        <button
          className={styles.pauseBtn}
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? 'Resume auto-advancing carousel' : 'Pause auto-advancing carousel'}
          aria-pressed={paused}
        >
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>

      {!paused && !prefersReducedMotion && (
        <div className={styles.progressBar} aria-hidden="true">
          <div
            key={current}
            className={styles.progressFill}
            style={{ '--duration': `${SLIDE_DURATION}ms` } as React.CSSProperties}
          />
        </div>
      )}

      <div className={styles.scrollCue} aria-hidden="true">
        <div className={styles.scrollLine} />
        <span>Scroll</span>
      </div>
    </section>
  );
};
