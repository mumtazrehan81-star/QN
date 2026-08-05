import {
  Award,
  BadgeCheck,
  CalendarClock,
  ClipboardCheck,
  Globe2,
  GraduationCap,
  Headphones,
  LineChart,
  Rocket,
  ShieldCheck,
  UserRoundCheck,
  Users,
  Video,
  Wallet,
} from 'lucide-react';

import type { Feature, ProcessStep, Statistic } from '@/types';

/* --------------------------------- Stats --------------------------------- */

export const statistics: Statistic[] = [
  { label: 'Active Students', value: 4800, suffix: '+', icon: Users },
  { label: 'Countries Served', value: 32, suffix: '+', icon: Globe2 },
  { label: 'Certified Teachers', value: 65, suffix: '+', icon: GraduationCap },
  { label: 'Years of Experience', value: 12, suffix: '+', icon: Award },
];

/* ------------------------------ Why choose us ----------------------------- */

export const whyChooseUs: Feature[] = [
  {
    title: 'Certified, Vetted Teachers',
    description:
      'Every instructor holds a formal Ijazah, Hifz or Alimah qualification and passes a background check, a recitation assessment and a teaching demo before joining.',
    icon: BadgeCheck,
  },
  {
    title: 'One-to-One Live Classes',
    description:
      'No pre-recorded videos and no crowded group calls. Each session is a private lesson where the full time belongs to one student.',
    icon: Video,
  },
  {
    title: 'Scheduling That Fits Real Life',
    description:
      'Classes run from 6:00 AM to 11:00 PM GMT, seven days a week. Reschedule around school, work or travel without losing a lesson.',
    icon: CalendarClock,
  },
  {
    title: 'Male & Female Instructors',
    description:
      'Sisters, children and families can request a female teacher at any time. Preferences are honoured without needing to explain them.',
    icon: UserRoundCheck,
  },
  {
    title: 'Measured, Reported Progress',
    description:
      'Written progress reports show exactly which pages, rules and Surahs have been covered — so improvement is visible, not assumed.',
    icon: LineChart,
  },
  {
    title: 'Transparent, Fair Pricing',
    description:
      'No registration fee, no hidden charges and no long lock-in. Pause or cancel your plan whenever you need to.',
    icon: Wallet,
  },
  {
    title: 'Safe & Private Learning',
    description:
      'Private sessions, GDPR-aligned data handling and optional parental access to every class. Recordings are only enabled with written consent.',
    icon: ShieldCheck,
  },
  {
    title: 'Support Seven Days a Week',
    description:
      'A real academic advisor answers on WhatsApp and email — usually within a couple of hours, including weekends.',
    icon: Headphones,
  },
];

/* ----------------------------- Learning process --------------------------- */

export const learningProcess: ProcessStep[] = [
  {
    step: 1,
    title: 'Book Your Free Trial',
    description:
      'Tell us the student’s age, goals and preferred timings. It takes about a minute and no payment details are needed.',
    icon: ClipboardCheck,
  },
  {
    step: 2,
    title: 'Meet Your Matched Teacher',
    description:
      'We pair you with an instructor who fits your language, gender preference and learning goal, then confirm your slot by email and WhatsApp.',
    icon: UserRoundCheck,
  },
  {
    step: 3,
    title: 'Start Learning Live',
    description:
      'Attend three full-length one-to-one classes. Your teacher assesses your level and builds a study plan around your pace.',
    icon: Video,
  },
  {
    step: 4,
    title: 'Progress & Grow',
    description:
      'Continue with a plan that suits you, track improvement through written reports, and adjust your schedule whenever life changes.',
    icon: Rocket,
  },
];

/* ------------------------------ Trust badges ------------------------------ */

export const trustBadges = [
  { label: 'Ijazah-certified teachers', icon: BadgeCheck },
  { label: '3 free trial classes', icon: ClipboardCheck },
  { label: 'Students in 32+ countries', icon: Globe2 },
  { label: 'No card required', icon: ShieldCheck },
];

/* -------------------------- About page storytelling ----------------------- */

export const academyValues: Feature[] = [
  {
    title: 'Sincerity',
    description:
      'We teach the Book of Allah as an act of service first and a business second. That principle shapes how we price, hire and support families.',
    icon: Award,
  },
  {
    title: 'Excellence',
    description:
      'Correct pronunciation, verified qualifications and honest assessments. We would rather tell you the truth about your level than flatter you.',
    icon: GraduationCap,
  },
  {
    title: 'Accessibility',
    description:
      'Quality Quran education should not depend on your postcode. Our teachers work across every time zone so distance stops being a barrier.',
    icon: Globe2,
  },
  {
    title: 'Care',
    description:
      'Students are people, not enrolment numbers. Teachers remember what you struggled with last week and check how your exams went.',
    icon: Users,
  },
];

export const milestones = [
  {
    year: '2013',
    title: 'The first ten students',
    description:
      'Noor Quran Academy began with two teachers and ten students, connecting families in the UK with instructors in Cairo.',
  },
  {
    year: '2016',
    title: 'A dedicated kids programme',
    description:
      'We built an early-years curriculum after parents told us adult teaching methods simply did not hold young children’s attention.',
  },
  {
    year: '2019',
    title: 'Female faculty expansion',
    description:
      'Growing demand from sisters and families led us to recruit a full female faculty of Hafizah and Alimah instructors.',
  },
  {
    year: '2022',
    title: 'Ijazah pathway launched',
    description:
      'Advanced students gained access to Sanad-holding Qaris, opening a formal certification route within the academy.',
  },
  {
    year: '2026',
    title: '4,800 students in 32 countries',
    description:
      'Today our faculty of 65+ certified teachers supports families across six continents, seven days a week.',
  },
];
