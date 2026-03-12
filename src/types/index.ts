// ─── Hero Slide ────────────────────────────────────────────────────────────
export interface HeroSlide {
  id: number;
  headline: string;
  subheadline: string;
  cta: string;
  ctaSecondary?: string;
  accentColor: string;
  bgGradient: string;
}

// ─── Car Model ─────────────────────────────────────────────────────────────
export type ModelSeries = 'M' | '3' | '5' | '7' | 'X' | 'i' | 'Z';

export interface CarModel {
  id: string;
  name: string;
  image: string | null;
  series: ModelSeries;
  year: number;
  horsepower: number;
  torque: number;
  zeroToSixty: number;
  topSpeed: number;
  drivetrain: 'RWD' | 'AWD' | 'xDrive' | 'eDrive';
  bodyStyle: 'Sedan' | 'Coupe' | 'SUV' | 'Convertible' | 'Wagon' | 'Roadster';
  price: string;
  engine: string;
  color: string;
  tagline: string;
}

// ─── Timeline Event ─────────────────────────────────────────────────────────
export interface TimelineEvent {
  year: number;
  title: string;
  description: string;
  category: 'founding' | 'innovation' | 'motorsport' | 'design' | 'electric';
  icon: string;
}

// ─── News Article ───────────────────────────────────────────────────────────
export type ArticleCategory = 'Review' | 'News' | 'Technology' | 'Motorsport' | 'Press';

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  author: string;
  date: string;
  readTime: number;
  accentColor: string;
}

// ─── Contact Form ───────────────────────────────────────────────────────────
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  newsletter: boolean;
}

export type FormErrors = Partial<Record<keyof ContactFormData, string>>;

// ─── Filter ─────────────────────────────────────────────────────────────────
export type GalleryFilter = 'All' | ModelSeries;
