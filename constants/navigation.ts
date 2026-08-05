import {
  BookOpen,
  GraduationCap,
  Heart,
  HelpCircle,
  Landmark,
  MessageSquareQuote,
  Newspaper,
  Phone,
  Sparkles,
  Tag,
  Users,
} from 'lucide-react';

import type { NavItem, NavLink } from '@/types';

/** Primary header navigation. Items with `children` render as a mega menu. */
export const mainNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Courses',
    href: '/courses',
    children: [
      {
        label: 'Noorani Qaida',
        href: '/courses/noorani-qaida',
        description: 'Arabic letters, sounds and joining — the first step.',
        icon: BookOpen,
      },
      {
        label: 'Quran Recitation',
        href: '/courses/quran-recitation',
        description: 'Read fluently with correct pronunciation.',
        icon: Sparkles,
      },
      {
        label: 'Tajweed Mastery',
        href: '/courses/tajweed-mastery',
        description: 'Rules of recitation taught by qualified Qaris.',
        icon: GraduationCap,
      },
      {
        label: 'Quran Memorisation',
        href: '/courses/quran-memorisation',
        description: 'Structured Hifz plans with daily revision.',
        icon: Heart,
      },
      {
        label: 'Islamic Studies',
        href: '/courses/islamic-studies',
        description: 'Aqeedah, Fiqh, Seerah and daily duas.',
        icon: Landmark,
      },
      {
        label: 'Quran for Kids',
        href: '/courses/quran-for-kids',
        description: 'Playful, patient lessons for ages 4–12.',
        icon: Users,
      },
    ],
  },
  { label: 'Teachers', href: '/teachers' },
  { label: 'Pricing', href: '/pricing' },
  {
    label: 'More',
    href: '/blog',
    children: [
      {
        label: 'Testimonials',
        href: '/testimonials',
        description: 'Stories from families in 30+ countries.',
        icon: MessageSquareQuote,
      },
      {
        label: 'Blog',
        href: '/blog',
        description: 'Guides on Tajweed, Hifz and family routines.',
        icon: Newspaper,
      },
      {
        label: 'FAQs',
        href: '/faqs',
        description: 'Answers about classes, fees and scheduling.',
        icon: HelpCircle,
      },
      {
        label: 'Pricing Plans',
        href: '/pricing',
        description: 'Monthly, quarterly and family packages.',
        icon: Tag,
      },
      {
        label: 'Contact Us',
        href: '/contact',
        description: 'Talk to an academic advisor today.',
        icon: Phone,
      },
    ],
  },
  { label: 'Contact', href: '/contact' },
];

/** Grouped footer links. */
export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: 'Academy',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Teachers', href: '/teachers' },
      { label: 'Testimonials', href: '/testimonials' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Courses',
    links: [
      { label: 'Noorani Qaida', href: '/courses/noorani-qaida' },
      { label: 'Quran Recitation', href: '/courses/quran-recitation' },
      { label: 'Tajweed Mastery', href: '/courses/tajweed-mastery' },
      { label: 'Quran Memorisation', href: '/courses/quran-memorisation' },
      { label: 'Quran for Kids', href: '/courses/quran-for-kids' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Free Trial', href: '/free-trial' },
      { label: 'Pricing Plans', href: '/pricing' },
      { label: 'FAQs', href: '/faqs' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms-and-conditions' },
    ],
  },
];
