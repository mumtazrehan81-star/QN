import type { Testimonial } from '@/types';

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Ahmed',
    role: 'Parent of two students',
    country: 'United Kingdom',
    countryCode: 'GB',
    rating: 5,
    course: 'Quran for Kids',
    quote:
      'My children used to dread their Quran lessons. Six months with Ustadha Aisha and they now remind me when it is time to log in. The short parent summary after each class is the detail I appreciate most.',
  },
  {
    id: 't2',
    name: 'Bilal Osman',
    role: 'Adult learner',
    country: 'United States',
    countryCode: 'US',
    rating: 5,
    course: 'Quran Recitation',
    quote:
      'I was thirty-four and could barely read a line. Qari Yusuf never once made me feel embarrassed. I completed my first full Juz last month — something I honestly thought would never happen.',
  },
  {
    id: 't3',
    name: 'Amina Diallo',
    role: 'University student',
    country: 'France',
    countryCode: 'FR',
    rating: 5,
    course: 'Tajweed Mastery',
    quote:
      'The Tajweed course is genuinely rigorous. Sheikh Abdullah corrects the smallest details of my Makharij, and my recitation has changed completely in under a year.',
  },
  {
    id: 't4',
    name: 'Yasmin Karim',
    role: 'Parent',
    country: 'Canada',
    countryCode: 'CA',
    rating: 5,
    course: 'Quran Memorisation',
    quote:
      'Sheikh Ibrahim rebuilt my son’s revision plan around his school timetable. He has memorised nine Juz and, more importantly, he has retained them.',
  },
  {
    id: 't5',
    name: 'Ahmad Rizvi',
    role: 'Working professional',
    country: 'Australia',
    countryCode: 'AU',
    rating: 5,
    course: 'Islamic Studies',
    quote:
      'Classes at 5:30 AM before work sounded impossible. The scheduling team made it effortless, and in two years I have missed only a handful of lessons.',
  },
  {
    id: 't6',
    name: 'Fatima Al-Mansoori',
    role: 'Adult learner',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    rating: 5,
    course: 'Noorani Qaida',
    quote:
      'As a sister I wanted a female teacher and a private class. Ustadha Khadija gave me both, along with more patience than I expected. I finished Qaida in fourteen weeks.',
  },
  {
    id: 't7',
    name: 'Ibrahim Yusuf',
    role: 'Parent of three students',
    country: 'Germany',
    countryCode: 'DE',
    rating: 5,
    course: 'Family Plan',
    quote:
      'The family plan made it affordable to enrol all three children. Same teacher, back-to-back slots, one invoice. It removed every excuse we used to have.',
  },
  {
    id: 't8',
    name: 'Zainab Hussain',
    role: 'Teenage student',
    country: 'South Africa',
    countryCode: 'ZA',
    rating: 5,
    course: 'Tajweed Mastery',
    quote:
      'I joined for the free trial with no intention of continuing. Two years later I am preparing for my Ijazah assessment. That first lesson changed everything.',
  },
  {
    id: 't9',
    name: 'Omar Cheikh',
    role: 'Parent',
    country: 'Netherlands',
    countryCode: 'NL',
    rating: 5,
    course: 'Quran for Kids',
    quote:
      'What convinced me was the trial. No card details, no pressure — just a real teacher spending thirty minutes with my daughter and telling us honestly where she should start.',
  },
];

/** Testimonials surfaced on the homepage carousel. */
export const featuredTestimonials = testimonials.slice(0, 6);
