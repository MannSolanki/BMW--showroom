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
export type ModelSeries = 'M' | '3' | '5' | '7' | '8' | 'X' | 'i' | 'Z';
export type CarCategory = 'm' | 'z' | 'i' | 'x' | 'standard';
export interface IndianPricing {
  exShowroom: number;
  onRoadEstimate: number;
}

export interface CarModel {
  id: string;
  brand: string;
  name: string;
  mainImage: string | null;
  gallery: string[];
  description: string;
  series: ModelSeries;
  category: CarCategory;
  year: number;
  horsepower: number;
  torque: number;
  zeroToSixty: number;
  topSpeed: number;
  drivetrain: 'RWD' | 'AWD' | 'xDrive' | 'eDrive';
  bodyStyle: 'Sedan' | 'Coupe' | 'SUV' | 'Convertible' | 'Wagon' | 'Roadster';
  pricingIndia: IndianPricing;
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
export type GalleryFilter = 'all' | CarCategory;
