import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { carModels } from '@/data';
import { useInView } from '@/hooks/useInView';
import type { CarModel, GalleryFilter } from '@/types';
import { handleCarImageError } from '@/utils/carImage';
import {
  cityPricingOptions,
  formatIndianPrice,
  getCityOnRoadPrice,
  getCityPricingOption,
  indianPricingNote,
  type CityPricingId,
} from '@/utils/pricing';
import { CarSilhouette } from './CarSilhouette';
import styles from './ModelGallery.module.css';

const m5ViewLabels = ['Main image', 'Extra view', 'Side view', 'Front view', 'Rear view', 'Dashboard view'];
const FILTER_OPTIONS: Array<{ label: string; value: GalleryFilter }> = [
  { label: 'All Cars', value: 'all' },
  { label: 'M Competition', value: 'm' },
  { label: 'Z Series', value: 'z' },
  { label: 'I Series', value: 'i' },
  { label: 'X Series', value: 'x' },
];

const ModelCard: React.FC<{ model: CarModel; index: number }> = ({ model, index }) => {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.1 });
  const [hovered, setHovered] = useState(false);
  const [selectedCity, setSelectedCity] = useState<CityPricingId>('delhi');
  const navigate = useNavigate();
  const cityOption = getCityPricingOption(selectedCity);
  const exShowroomPrice = formatIndianPrice(model.pricingIndia.exShowroom);
  const onRoadPrice = formatIndianPrice(getCityOnRoadPrice(model.pricingIndia.onRoadEstimate, selectedCity));

  return (
    <article
      ref={ref as React.Ref<HTMLElement>}
      className={`car-card bmw-stripe-host ${styles.card} ${inView ? styles.cardVisible : ''}`}
      data-category={model.category}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      tabIndex={0}
      aria-label={`${model.year} BMW ${model.name}. Ex-showroom ${exShowroomPrice}. On-road ${cityOption.label} ${onRoadPrice}.`}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === 'Enter') setHovered((current) => !current);
      }}
    >
      <span className="bmw-stripe bmw-stripe-top" aria-hidden="true" />
      <div
        className={styles.visual}
        style={{ background: `radial-gradient(ellipse at center bottom, ${model.color}18, transparent 65%)` }}
      >
        {model.mainImage ? (
          <img
            src={model.mainImage}
            alt={model.name}
            loading="lazy"
            className={`${styles.carImage} ${hovered ? styles.carImageHovered : ''}`}
            referrerPolicy="no-referrer"
            onError={handleCarImageError}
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
        <div className={`${styles.pricingPanel} ${hovered ? styles.pricingPanelHovered : ''}`}>
          <p className={styles.priceLine}>
            <span className={styles.priceLabel}>Ex-Showroom</span>
            <strong key="ex-showroom" className={styles.priceValue}>
              {exShowroomPrice}
            </strong>
          </p>
          <p className={styles.priceLine}>
            <span className={styles.priceLabel}>{`On-Road (${cityOption.label})`}</span>
            <strong key={selectedCity} className={`${styles.priceValue} ${styles.priceValueAnimated}`}>
              {onRoadPrice}
            </strong>
          </p>
          <p className={styles.priceNote}>*{indianPricingNote}</p>
        </div>

        <div className={styles.citySelectorWrap}>
          <label htmlFor={`city-${model.id}`} className={styles.selectorLabel}>
            City Selector
          </label>
          <select
            id={`city-${model.id}`}
            className={styles.citySelector}
            value={selectedCity}
            onChange={(event) => setSelectedCity(event.target.value as CityPricingId)}
            aria-label={`Select Indian city pricing for ${model.name}`}
          >
            {cityPricingOptions.map((city) => (
              <option key={city.id} value={city.id}>
                {city.label}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.availabilityCard} aria-label={`Showroom availability in ${cityOption.label}`}>
          <span className={styles.availabilityLabel}>{`Available in ${cityOption.label}`}</span>
          <strong className={styles.availabilityValue}>{`${cityOption.showrooms} BMW Showrooms`}</strong>
        </div>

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
          <button
            type="button"
            className={`bmw-stripe-host ${styles.primaryButton}`}
            aria-label={`Open details for ${model.name}`}
            onClick={() => navigate(`/cars/${model.id}`)}
          >
            <span className="bmw-stripe bmw-stripe-bottom" aria-hidden="true" />
            View Details
          </button>
        </div>
      </div>
    </article>
  );
};

const FeaturedModelGallery: React.FC<{ model: CarModel }> = ({ model }) => {
  const allViews = [model.mainImage, ...model.gallery].filter((image): image is string => Boolean(image));
  const [activeImage, setActiveImage] = useState(allViews[0] ?? '');

  useEffect(() => {
    setActiveImage(allViews[0] ?? '');
  }, [model.id]);

  if (!allViews.length) return null;

  return (
    <section className={styles.featurePanel} aria-label={`${model.name} image gallery`}>
      <div className={styles.featureStage}>
        <img
          src={activeImage}
          alt={model.name}
          className={styles.carGalleryImage}
          referrerPolicy="no-referrer"
          onError={handleCarImageError}
        />
      </div>

      <div className={styles.featureBody}>
        <div className={styles.featureHeader}>
          <span className={styles.featureLabel}>New Addition</span>
          <h3 className={styles.featureTitle}>{model.name}</h3>
          <p className={styles.featureIntro}>
            A six-view studio gallery covering the main profile, extra angle, side, front, rear, and interior.
          </p>
        </div>

        <div className={styles.featureSpecs} aria-label={`Key details for ${model.name}`}>
          <span>{model.horsepower} hp</span>
          <span>{model.zeroToSixty}s 0-60</span>
          <span>{model.topSpeed} mph</span>
          <span>{model.drivetrain}</span>
        </div>

        <div className={styles.galleryGrid}>
          {allViews.map((image, index) => (
            <button
              key={image}
              type="button"
              className={`${styles.galleryThumb} ${activeImage === image ? styles.galleryThumbActive : ''}`}
              onClick={() => setActiveImage(image)}
              aria-pressed={activeImage === image}
              aria-label={`Show ${m5ViewLabels[index] ?? `view ${index + 1}`} of ${model.name}`}
            >
              <img
                src={image}
                alt={`${model.name} ${m5ViewLabels[index] ?? `view ${index + 1}`}`}
                className={styles.carGalleryImage}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={handleCarImageError}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ModelGallery: React.FC = () => {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });
  const gridRef = useRef<HTMLDivElement>(null);
  const hideTimersRef = useRef(new Map<HTMLElement, number>());
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('all');
  const featuredModel =
    activeFilter === 'all'
      ? carModels.find((model) => model.id === 'bmw-m5-2025')
      : carModels.find((model) => model.category === activeFilter && (model.mainImage || model.gallery.length > 0));

  useEffect(() => {
    const cards = Array.from(gridRef.current?.querySelectorAll<HTMLElement>('.car-card') ?? []);

    // Filter the live card nodes by their data-category to preserve the fade transition.
    cards.forEach((card) => {
      const activeTimer = hideTimersRef.current.get(card);
      if (activeTimer) {
        window.clearTimeout(activeTimer);
        hideTimersRef.current.delete(card);
      }

      const cardCategory = card.dataset.category as Exclude<GalleryFilter, 'all'> | undefined;
      const isMatch = activeFilter === 'all' || cardCategory === activeFilter;
      card.dataset.filterState = isMatch ? 'in' : 'out';

      if (isMatch) {
        card.hidden = false;
        card.classList.remove(styles.cardHidden);

        requestAnimationFrame(() => {
          if (card.dataset.filterState !== 'in') return;
          card.classList.remove(styles.cardFilteredOut);
          card.removeAttribute('aria-hidden');
        });

        return;
      }

      card.classList.add(styles.cardFilteredOut);
      card.setAttribute('aria-hidden', 'true');

      const timeout = window.setTimeout(() => {
        card.hidden = true;
        card.classList.add(styles.cardHidden);
        hideTimersRef.current.delete(card);
      }, 280);

      hideTimersRef.current.set(card, timeout);
    });
  }, [activeFilter]);

  useEffect(() => {
    return () => {
      hideTimersRef.current.forEach((timeout) => window.clearTimeout(timeout));
      hideTimersRef.current.clear();
    };
  }, []);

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
            A broader BMW lineup, with every card and detail page now driven from a local image library for reliable
            loading.
          </p>
        </div>

        <div className={styles.filterBar} role="toolbar" aria-label="Filter BMW models by series">
          {FILTER_OPTIONS.map((filter) => (
            <button
              key={filter.value}
              type="button"
              className={`bmw-stripe-host ${styles.filterButton} ${activeFilter === filter.value ? styles.filterButtonActive : ''}`}
              aria-pressed={activeFilter === filter.value}
              onClick={() => setActiveFilter(filter.value)}
            >
              <span
                className={`bmw-stripe bmw-stripe-bottom ${activeFilter === filter.value ? 'bmw-stripe-visible' : ''}`}
                aria-hidden="true"
              />
              {filter.label}
            </button>
          ))}
        </div>

        <div ref={gridRef} className={styles.grid} aria-label="Featured BMW models">
          {carModels.map((model, index) => (
            <ModelCard key={model.id} model={model} index={index} />
          ))}
        </div>

        {featuredModel && <FeaturedModelGallery model={featuredModel} />}
      </div>
    </section>
  );
};
