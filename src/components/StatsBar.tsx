import React from 'react';
import { useInView } from '@/hooks/useInView';
import { useCountUp } from '@/hooks/useCountUp';
import styles from './StatsBar.module.css';

interface Stat { label: string; value: number; suffix?: string; prefix?: string; }

const stats: Stat[] = [
  { label: 'Years of Excellence', value: 107, suffix: '+' },
  { label: 'Current Models',      value: 48 },
  { label: 'Max Horsepower',      value: 727, suffix: ' hp' },
  { label: 'Countries Sold In',   value: 140, suffix: '+' },
];

const StatItem: React.FC<{ stat: Stat; delay: number; inView: boolean }> = ({ stat, delay, inView }) => {
  const count = useCountUp({ end: stat.value, enabled: inView, duration: 1800 });
  return (
    <div
      className={`${styles.item} ${inView ? styles.itemVisible : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <span className={styles.value} aria-label={`${stat.value}${stat.suffix ?? ''}`}>
        {stat.prefix ?? ''}
        {count}
        {stat.suffix ?? ''}
      </span>
      <span className={styles.label}>{stat.label}</span>
    </div>
  );
};

export const StatsBar: React.FC = () => {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <div
      ref={ref}
      className={styles.bar}
      role="region"
      aria-label="BMW by the numbers"
    >
      {stats.map((s, i) => (
        <StatItem key={s.label} stat={s} delay={i * 100} inView={inView} />
      ))}
    </div>
  );
};
