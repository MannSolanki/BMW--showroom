import React from 'react';
import styles from './Footer.module.css';

export const Footer: React.FC = () => (
  <footer className={styles.footer} role="contentinfo">
    <div className="section-container">
      <div className={styles.grid}>
        <div className={styles.brand}>
          <span className={styles.logo} aria-label="BMW Fan Site">
            B<span className={styles.logoAccent}>M</span>W
          </span>
          <p className={styles.tagline}>The Ultimate Driving Machine</p>
          <p className={styles.disclaimer}>
            This is an independent fan site, not affiliated with BMW AG. All BMW trademarks, model names, and related
            marks belong to Bayerische Motoren Werke AG.
          </p>
        </div>

        {[
          {
            heading: 'Models',
            links: ['3 Series', '5 Series', 'M Division', 'X Series', 'i Division', 'Z Series'],
          },
          {
            heading: 'Explore',
            links: ['Model Gallery', 'Heritage', 'News and Reviews', 'Compare Models', 'Contact'],
          },
          {
            heading: 'Community',
            links: ['Newsletter', 'Instagram', 'Facebook', 'YouTube', 'Reddit'],
          },
        ].map((column) => (
          <nav key={column.heading} aria-label={`${column.heading} links`}>
            <h3 className={styles.colHeading}>{column.heading}</h3>
            <ul className={styles.linkList} role="list">
              {column.links.map((link) => (
                <li key={link}>
                  <a href="#" className={styles.link}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className={styles.bottom}>
        <p className={styles.copyright}>Copyright 2024 BMW Fan Site | Concept Design | Munich-inspired</p>
        <p className={styles.legal}>Fan site | Not affiliated with BMW AG</p>
      </div>
    </div>
  </footer>
);
