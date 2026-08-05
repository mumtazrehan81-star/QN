import type { LucideIcon } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*                                 Navigation                                  */
/* -------------------------------------------------------------------------- */

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  icon?: LucideIcon;
}

export interface NavItem extends NavLink {
  /** When present the item renders as a mega-menu trigger instead of a link. */
  children?: NavLink[];
}

/* -------------------------------------------------------------------------- */
/*                                   Courses                                   */
/* -------------------------------------------------------------------------- */

export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';

export interface Course {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  duration: string;
  level: CourseLevel;
  languages: string[];
  lessonsPerWeek: string;
  ageGroup: string;
  outcomes: string[];
  curriculum: { title: string; detail: string }[];
  featured?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                                   Teachers                                  */
/* -------------------------------------------------------------------------- */

export interface Teacher {
  slug: string;
  name: string;
  role: string;
  qualification: string;
  experience: string;
  languages: string[];
  rating: number;
  reviews: number;
  specialities: string[];
  image: string;
  bio: string;
  gender: 'male' | 'female';
}

/* -------------------------------------------------------------------------- */
/*                                 Testimonials                                */
/* -------------------------------------------------------------------------- */

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  country: string;
  countryCode: string;
  rating: number;
  quote: string;
  course: string;
}

/* -------------------------------------------------------------------------- */
/*                                   Pricing                                   */
/* -------------------------------------------------------------------------- */

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  price: number;
  /** Undiscounted reference price, used to render a struck-through anchor. */
  compareAtPrice?: number;
  billingPeriod: string;
  billingNote: string;
  classesPerWeek: string;
  classLength: string;
  features: string[];
  excluded?: string[];
  ctaLabel: string;
  highlighted?: boolean;
  badge?: string;
}

export interface PlanComparisonRow {
  feature: string;
  /** Value per plan id — `true`/`false` render as icons, strings render as text. */
  values: Record<string, boolean | string>;
}

/* -------------------------------------------------------------------------- */
/*                                     FAQ                                     */
/* -------------------------------------------------------------------------- */

export type FaqCategory = 'General' | 'Classes' | 'Pricing' | 'Technical';

export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: FaqCategory;
}

/* -------------------------------------------------------------------------- */
/*                                     Blog                                    */
/* -------------------------------------------------------------------------- */

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  readingTime: string;
  image: string;
  tags: string[];
  /** Simple block content keeps the demo dependency-free and type-safe. */
  content: BlogBlock[];
}

export type BlogBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string; attribution?: string };

/* -------------------------------------------------------------------------- */
/*                                Marketing bits                               */
/* -------------------------------------------------------------------------- */

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Statistic {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  icon: LucideIcon;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

/* -------------------------------------------------------------------------- */
/*                                    Forms                                    */
/* -------------------------------------------------------------------------- */

export type FormStatus = 'idle' | 'success' | 'error';

export interface FormState {
  status: FormStatus;
  message: string;
  /** Field-level messages keyed by input name, surfaced under each control. */
  errors?: Record<string, string[]>;
}
