import React, { useMemo, useState } from 'react';
import { carModels } from '@/data';
import { useInView } from '@/hooks/useInView';
import type { CarModel, GalleryFilter, ModelSeries } from '@/types';
import { CarSilhouette } from './CarSilhouette';
import styles from './ModelGallery.module.css';

const filters: { value: GalleryFilter; label: string }[] = [
  { value: 'All', label: 'All Models' },
  { value: 'M', label: 'M Series' },
  { value: '3', label: '3 Series' },
  { value: '5', label: '5 Series' },
  { value: '7', label: '7 Series' },
  { value: 'X', label: 'X Series' },
  { value: 'i', label: 'i Division' },
  { value: 'Z', label: 'Z Series' },
];

const ModelCard: React.FC<{ model: CarModel; index: number }> = ({ model, index }) => {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.1 });
  const [hovered, setHovered] = useState(false);

  return (
    <article
      ref={ref as React.Ref<HTMLElement>}
      className={`${styles.card} ${inView ? styles.cardVisible : ''}`}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      tabIndex={0}
      aria-label={`${model.year} BMW ${model.name} - ${model.horsepower}hp, from ${model.price}`}
      onKeyDown={(event) => {
        if (event.key === 'Enter') setHovered((current) => !current);
      }}
    >
      <div
        className={styles.visual}
        style={{ background: `radial-gradient(ellipse at center bottom, ${model.color}18, transparent 65%)` }}
      >
        {model.image ? (
          <img
            src={model.image}
            alt={model.name}
            loading="lazy"
            className={`${styles.carImage} ${hovered ? styles.carImageHovered : ''}`}
          />
        ) : (
          <CarSilhouette
            color={model.color}
            className={`${styles.carSvg} ${hovered ? styles.carSvgHovered : ''}`}
            aria-hidden
          />
        )}

        <div
          className={styles.glow}
          style={{ background: `radial-gradient(ellipse at center, ${model.color}30, transparent 70%)` }}
        />

        <span className={styles.badge} aria-hidden="true">
          {model.series === 'M' ? 'M' : `${model.series} Series`}
        </span>
      </div>

      <div className={styles.body}>
        <div
          className={`${styles.accentLine} ${hovered ? styles.accentLineVisible : ''}`}
          style={{ background: model.color }}
          aria-hidden="true"
        />

        <p className={styles.seriesLabel}>
          {model.series === 'i' ? 'i Division' : `${model.series} Series - ${model.bodyStyle}`}
        </p>
        <h3 className={styles.modelName}>{model.name}</h3>
        <p className={styles.tagline}>{model.tagline}</p>

        <div className={styles.specs} aria-label={`Key specifications for ${model.name}`}>
          <div className={styles.spec}>
            <span className={styles.specVal}>{model.horsepower}</span>
            <span className={styles.specKey}>hp</span>
          </div>
          <div className={styles.specDivider} aria-hidden="true" />
          <div className={styles.spec}>
            <span className={styles.specVal}>{model.zeroToSixty}</span>
            <span className={styles.specKey}>0-60s</span>
          </div>
          <div className={styles.specDivider} aria-hidden="true" />
          <div className={styles.spec}>
            <span className={styles.specVal}>{model.topSpeed}</span>
            <span className={styles.specKey}>mph</span>
          </div>
        </div>

        <div className={styles.footer}>
          <span className={styles.price}>
            From <strong>{model.price}</strong>
          </span>
          <span
            className={styles.arrow}
            style={{ borderColor: `${model.color}60`, color: model.color }}
            aria-hidden="true"
          >
            -&gt;
          </span>
        </div>
      </div>
    </article>
  );
};

export const ModelGallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All');
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return carModels;
    return carModels.filter((model) => model.series === (activeFilter as ModelSeries));
  }, [activeFilter]);

  return (
    <section id="gallery" className={styles.section} aria-label="BMW Model Gallery">
      <div className="section-container">
        <div ref={ref} className={`${styles.header} ${inView ? styles.headerVisible : ''}`}>
          <div className={styles.sectionLabel} aria-hidden="true">
            Vehicle Lineup
          </div>
          <h2 className={styles.title}>
            ICONIC
            <br />
            MACHINES
          </h2>
          <p className={styles.intro}>
            Every BMW is a carefully considered equation - engineering precision balanced with driving joy.
            Explore the full range.
          </p>
        </div>

        <div className={styles.filters} role="tablist" aria-label="Filter models by series">
          {filters.map((filter) => (
            <button
              key={filter.value}
              role="tab"
              aria-selected={activeFilter === filter.value}
              className={`${styles.filterBtn} ${activeFilter === filter.value ? styles.filterActive : ''}`}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div
          className={styles.grid}
          role="tabpanel"
          aria-label={`Models filtered by: ${activeFilter}`}
          aria-live="polite"
        >
          {filtered.map((model, index) => (
            <ModelCard key={model.id} model={model} index={index} />
          ))}
        </div>

        <p className={styles.resultCount} aria-live="polite">
          Showing {filtered.length} of {carModels.length} models
        </p>
      </div>
    </section>
  );
};
