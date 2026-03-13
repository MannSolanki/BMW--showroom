import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Footer, Navbar, ScrollProgress } from '@/components';
import { carModels } from '@/data';
import { handleCarImageError } from '@/utils/carImage';
import {
  cityPricingOptions,
  formatIndianPrice,
  getCityOnRoadPrice,
  getCityPricingOption,
  indianPricingNote,
  type CityPricingId,
} from '@/utils/pricing';
import styles from './CarDetails.module.css';

const imageLabels = ['Hero', 'Gallery', 'Side', 'Front', 'Rear', 'Interior'];

export const CarDetails: React.FC = () => {
  const { carId } = useParams();
  const car = carModels.find((item) => item.id === carId);

  const images = useMemo(() => {
    if (!car) return [];
    return Array.from(new Set([car.mainImage, ...car.gallery].filter((image): image is string => Boolean(image))));
  }, [car]);

  const [activeImage, setActiveImage] = useState('');
  const [selectedCity, setSelectedCity] = useState<CityPricingId>('delhi');
  const cityOption = getCityPricingOption(selectedCity);
  const exShowroomPrice = car ? formatIndianPrice(car.pricingIndia.exShowroom) : '';
  const onRoadPrice = car ? formatIndianPrice(getCityOnRoadPrice(car.pricingIndia.onRoadEstimate, selectedCity)) : '';

  useEffect(() => {
    setActiveImage(images[0] ?? '');
  }, [images]);

  if (!car) {
    return (
      <>
        <ScrollProgress />
        <Navbar />
        <main className={styles.page}>
          <section className={`section-container ${styles.notFound}`}>
            <p className={styles.kicker}>Car Not Found</p>
            <h1 className={styles.title}>This model is not in the current lineup.</h1>
            <p className={styles.summary}>Return to the models section to pick one of the configured BMW detail pages.</p>
            <Link to="/#gallery" className={`bmw-stripe-host ${styles.backLink}`}>
              <span className="bmw-stripe bmw-stripe-bottom" aria-hidden="true" />
              Back to models
            </Link>
          </section>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <a className="skip-link" href="#car-details">
        Skip to car details
      </a>

      <ScrollProgress />
      <Navbar />

      <main id="car-details" className={styles.page}>
        <section className={`section-container ${styles.hero}`}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>{car.brand} Model Detail</p>
            <h1 className={styles.title}>{car.name}</h1>
            <p className={styles.summary}>{car.description}</p>

            <div className={styles.pills} aria-label={`Quick specs for ${car.name}`}>
              <span>{car.horsepower} hp</span>
              <span>{car.zeroToSixty}s 0-60</span>
              <span>{car.topSpeed} mph</span>
              <span>{car.drivetrain}</span>
            </div>

            <div className={styles.selectorRow}>
              <label htmlFor="details-city" className={styles.metaLabel}>
                City Selector
              </label>
              <select
                id="details-city"
                className={styles.citySelector}
                value={selectedCity}
                onChange={(event) => setSelectedCity(event.target.value as CityPricingId)}
              >
                {cityPricingOptions.map((city) => (
                  <option key={city.id} value={city.id}>
                    {city.label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.metaGrid}>
              <div>
                <span className={styles.metaLabel}>Powertrain</span>
                <strong>{car.engine}</strong>
              </div>
              <div>
                <span className={styles.metaLabel}>Body Style</span>
                <strong>{car.bodyStyle}</strong>
              </div>
              <div>
                <span className={styles.metaLabel}>Ex-Showroom (India)</span>
                <strong>{exShowroomPrice}</strong>
              </div>
              <div>
                <span className={styles.metaLabel}>{`On-Road (${cityOption.label})`}</span>
                <strong>{onRoadPrice}</strong>
              </div>
              <div>
                <span className={styles.metaLabel}>Model Year</span>
                <strong>{car.year}</strong>
              </div>
              <div>
                <span className={styles.metaLabel}>Showroom Availability</span>
                <strong>{`${cityOption.showrooms} BMW Showrooms in ${cityOption.label}`}</strong>
              </div>
            </div>

            <p className={styles.priceNote}>*{indianPricingNote}</p>

            <Link to="/#gallery" className={`bmw-stripe-host ${styles.backLink}`}>
              <span className="bmw-stripe bmw-stripe-bottom" aria-hidden="true" />
              Back to models
            </Link>
          </div>

          <div className={styles.heroMedia}>
            {activeImage && (
              <img
                src={activeImage}
                alt={car.name}
                className={styles.heroImage}
                referrerPolicy="no-referrer"
                onError={handleCarImageError}
              />
            )}
          </div>
        </section>

        <section className={`section-container ${styles.gallerySection}`} aria-label={`${car.name} gallery`}>
          <div className={styles.galleryHeader}>
            <p className={styles.kicker}>Gallery</p>
            <h2 className={styles.galleryTitle}>All Views</h2>
          </div>

          <div className={styles.galleryGrid}>
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                className={`${styles.galleryCard} ${activeImage === image ? styles.galleryCardActive : ''}`}
                onClick={() => setActiveImage(image)}
                aria-pressed={activeImage === image}
                aria-label={`Show ${imageLabels[index] ?? `View ${index + 1}`} image for ${car.name}`}
              >
                <img
                  src={image}
                  alt={`${car.name} ${imageLabels[index] ?? `view ${index + 1}`}`}
                  className={styles.galleryImage}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={handleCarImageError}
                />
              </button>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};
