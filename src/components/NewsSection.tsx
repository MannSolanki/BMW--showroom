import React, { useState } from 'react';
import { newsArticles } from '@/data';
import { useInView } from '@/hooks/useInView';
import type { ArticleCategory, NewsArticle } from '@/types';
import styles from './NewsSection.module.css';

const categoryColors: Record<ArticleCategory, string> = {
  Review: '#0066b1',
  News: '#111111',
  Technology: '#00aeef',
  Motorsport: '#e2231a',
  Press: '#7a7a7a',
};

const NewsCard: React.FC<{ article: NewsArticle; index: number; featured?: boolean }> = ({
  article,
  index,
  featured = false,
}) => {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.1 });
  const color = categoryColors[article.category];

  return (
    <article
      ref={ref as React.Ref<HTMLElement>}
      className={`${styles.card} ${featured ? styles.cardFeatured : ''} ${inView ? styles.cardVisible : ''}`}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
      tabIndex={0}
      aria-label={`${article.category}: ${article.title} - ${article.readTime} minute read`}
    >
      <div
        className={styles.visual}
        style={{ background: `linear-gradient(135deg, ${color}12, ${color}05)` }}
        aria-hidden="true"
      >
        <div className={styles.visualAccent} style={{ background: color }} aria-hidden="true" />
        <span className={styles.categoryBadge} style={{ color, borderColor: `${color}50` }}>
          {article.category}
        </span>
        <div className={styles.visualShape} style={{ borderColor: `${color}20` }} aria-hidden="true" />
      </div>

      <div className={styles.body}>
        <div className={styles.meta}>
          <time className={styles.date} dateTime={article.date}>
            {article.date}
          </time>
          <span className={styles.readTime}>{article.readTime} min read</span>
        </div>

        <h3 className={`${styles.title} ${featured ? styles.titleFeatured : ''}`}>{article.title}</h3>

        {(featured || article.excerpt) && <p className={styles.excerpt}>{article.excerpt}</p>}

        <div className={styles.footer}>
          <span className={styles.author}>By {article.author}</span>
          <span className={styles.readMore} style={{ color }} aria-hidden="true">
            Read -&gt;
          </span>
        </div>
      </div>

      <div
        className={styles.hoverGlow}
        style={{ background: `radial-gradient(ellipse at top left, ${color}0f, transparent 60%)` }}
        aria-hidden="true"
      />
    </article>
  );
};

export const NewsSection: React.FC = () => {
  const [filter, setFilter] = useState<ArticleCategory | 'All'>('All');
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  const filtered = filter === 'All' ? newsArticles : newsArticles.filter((article) => article.category === filter);
  const featured = filtered[0];
  const rest = filtered.slice(1);
  const categories: Array<ArticleCategory | 'All'> = ['All', 'Review', 'News', 'Technology', 'Motorsport', 'Press'];

  return (
    <section id="news" className={styles.section} aria-label="BMW News and Reviews">
      <div className="section-container">
        <div ref={ref} className={`${styles.header} ${inView ? styles.headerVisible : ''}`}>
          <div className={styles.sectionLabel}>Latest Updates</div>
          <h2 className={styles.title}>
            NEWS &amp;
            <br />
            REVIEWS
          </h2>

          <div className={styles.filters} role="tablist" aria-label="Filter articles by category">
            {categories.map((category) => (
              <button
                key={category}
                role="tab"
                aria-selected={filter === category}
                className={`${styles.filterBtn} ${filter === category ? styles.filterActive : ''}`}
                style={
                  filter === category && category !== 'All'
                    ? {
                        color: categoryColors[category as ArticleCategory],
                        borderColor: `${categoryColors[category as ArticleCategory]}50`,
                      }
                    : {}
                }
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid} role="tabpanel" aria-label={`Articles filtered by: ${filter}`} aria-live="polite">
          {featured && (
            <div className={styles.featuredWrap}>
              <NewsCard article={featured} index={0} featured />
            </div>
          )}

          {rest.length > 0 && (
            <div className={styles.restGrid}>
              {rest.map((article, index) => (
                <NewsCard key={article.id} article={article} index={index + 1} />
              ))}
            </div>
          )}
        </div>

        <div className={styles.viewAll}>
          <button className={styles.viewAllBtn} aria-label="View all BMW news articles">
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
};
