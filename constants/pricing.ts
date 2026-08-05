import type { PlanComparisonRow, PricingPlan } from '@/types';

export const pricingPlans: PricingPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    tagline: 'Flexible month-to-month study with no long commitment.',
    price: 45,
    billingPeriod: '/ month',
    billingNote: 'Billed monthly · cancel anytime',
    classesPerWeek: '3 classes per week',
    classLength: '30 minutes per class',
    ctaLabel: 'Start Monthly Plan',
    features: [
      '12 one-to-one live classes each month',
      'Choose a male or female teacher',
      'Flexible scheduling across all time zones',
      'Monthly written progress report',
      'Free make-up class for missed lessons',
      'Email and WhatsApp support',
    ],
    excluded: ['Priority teacher matching', 'Quarterly parent–teacher review'],
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    tagline: 'Our most popular plan — better value and steadier progress.',
    price: 120,
    compareAtPrice: 135,
    billingPeriod: '/ quarter',
    billingNote: 'Billed every 3 months · save 11%',
    classesPerWeek: '3 classes per week',
    classLength: '40 minutes per class',
    ctaLabel: 'Choose Quarterly',
    highlighted: true,
    badge: 'Most Popular',
    features: [
      '36 one-to-one live classes per quarter',
      'Longer 40-minute lessons',
      'Choose a male or female teacher',
      'Priority teacher matching',
      'Bi-weekly written progress report',
      'Quarterly parent–teacher review call',
      'Unlimited make-up classes',
      'Free Islamic Studies add-on session each month',
    ],
  },
  {
    id: 'family',
    name: 'Family',
    tagline: 'Enrol up to four family members under one simple invoice.',
    price: 199,
    compareAtPrice: 260,
    billingPeriod: '/ month',
    billingNote: 'Up to 4 students · save up to 24%',
    classesPerWeek: '3 classes per week, per student',
    classLength: '40 minutes per class',
    ctaLabel: 'Get the Family Plan',
    features: [
      'Up to 4 students on one account',
      '12 classes per month for each student',
      'Back-to-back sibling scheduling',
      'Dedicated academic advisor',
      'Consolidated monthly family report',
      'Priority teacher matching',
      'Unlimited make-up classes',
      'Free Islamic Studies course included',
    ],
  },
];

/** Feature matrix rendered by the comparison table on the pricing page. */
export const planComparison: PlanComparisonRow[] = [
  {
    feature: 'Live one-to-one classes',
    values: { monthly: '12 / month', quarterly: '36 / quarter', family: '12 / student' },
  },
  {
    feature: 'Class length',
    values: { monthly: '30 min', quarterly: '40 min', family: '40 min' },
  },
  {
    feature: 'Students included',
    values: { monthly: '1', quarterly: '1', family: 'Up to 4' },
  },
  {
    feature: 'Male or female teacher',
    values: { monthly: true, quarterly: true, family: true },
  },
  {
    feature: 'Flexible rescheduling',
    values: { monthly: true, quarterly: true, family: true },
  },
  {
    feature: 'Make-up classes',
    values: { monthly: '1 / month', quarterly: 'Unlimited', family: 'Unlimited' },
  },
  {
    feature: 'Written progress reports',
    values: { monthly: 'Monthly', quarterly: 'Bi-weekly', family: 'Monthly' },
  },
  {
    feature: 'Priority teacher matching',
    values: { monthly: false, quarterly: true, family: true },
  },
  {
    feature: 'Parent–teacher review call',
    values: { monthly: false, quarterly: 'Quarterly', family: 'Monthly' },
  },
  {
    feature: 'Islamic Studies add-on',
    values: { monthly: false, quarterly: '1 / month', family: 'Included' },
  },
  {
    feature: 'Dedicated academic advisor',
    values: { monthly: false, quarterly: false, family: true },
  },
];

/** Reassurance points shown under the pricing grid. */
export const pricingAssurances = [
  'No registration or setup fee',
  '3 free trial classes before you pay',
  'Cancel or pause your plan anytime',
  'Secure payment by card, PayPal or bank transfer',
];
