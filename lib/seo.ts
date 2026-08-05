import type { Metadata } from 'next';

import { siteConfig } from '@/constants/site';
import { absoluteUrl } from '@/lib/utils';

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  /** Relative path to an OG image; falls back to the site-wide default. */
  image?: string;
  keywords?: string[];
  type?: 'website' | 'article';
  publishedTime?: string;
  authors?: string[];
  noIndex?: boolean;
}

const DEFAULT_OG_IMAGE = '/images/og/default.jpg';

/**
 * Single source of truth for per-page metadata. Every route calls this so that
 * canonical URLs, Open Graph tags and Twitter cards stay consistent.
 */
export function buildMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  keywords = [],
  type = 'website',
  publishedTime,
  authors,
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(image);

  return {
    title,
    description,
    keywords: [
      'online Quran classes',
      'learn Quran online',
      'Quran teacher',
      'Tajweed course',
      'Hifz online',
      'Quran for kids',
      ...keywords,
    ],
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
        },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(authors ? { authors } : {}),
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
      creator: '@noorquranacad',
    },
  };
}

/** Shared page-header copy so headings and metadata never drift apart. */
export const pageIntros = {
  about: {
    eyebrow: 'About the Academy',
    title: 'Twelve years of teaching the Quran, one student at a time',
    description:
      'Noor Quran Academy connects families across the world with certified, carefully vetted Quran teachers — through private live lessons built around real schedules.',
  },
  courses: {
    eyebrow: 'Our Courses',
    title: 'Structured Quran programmes for every level',
    description:
      'From your very first Arabic letter to an Ijazah pathway, each course is taught one-to-one and paced around the student rather than a fixed syllabus.',
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Simple, honest pricing with no hidden fees',
    description:
      'Choose monthly flexibility, quarterly value, or a family plan covering up to four students. Every plan starts with three free trial classes.',
  },
  teachers: {
    eyebrow: 'Our Faculty',
    title: 'Certified teachers you can actually verify',
    description:
      'Every instructor holds a formal Ijazah, Hifz or Alimah qualification and passes a recitation assessment, a teaching demo and a background check.',
  },
  freeTrial: {
    eyebrow: 'Free Trial',
    title: 'Three free classes. No card. No pressure.',
    description:
      'Tell us about the student and we will match them with a suitable teacher, usually within 24 hours. If it is not the right fit, simply walk away.',
  },
  testimonials: {
    eyebrow: 'Student Stories',
    title: 'What families in 32 countries say about us',
    description:
      'Unedited feedback from parents, adult learners and Hifz students about the teachers they study with every week.',
  },
  blog: {
    eyebrow: 'Blog',
    title: 'Guides on Tajweed, Hifz and family study routines',
    description:
      'Practical articles written by our own faculty — no filler, no recycled listicles, just what actually helps students progress.',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Talk to a real academic advisor',
    description:
      'Questions about levels, scheduling or fees? Message us on WhatsApp, send an email, or use the form below — we usually reply within a few hours.',
  },
  faqs: {
    eyebrow: 'FAQs',
    title: 'Answers to the questions families ask most',
    description:
      'Everything about trial classes, scheduling, teacher preferences, pricing and the technology you need to get started.',
  },
} as const;
