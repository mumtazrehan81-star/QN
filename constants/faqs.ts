import type { Faq } from '@/types';

export const faqs: Faq[] = [
  {
    id: 'f1',
    category: 'General',
    question: 'How do the free trial classes work?',
    answer:
      'You book a time that suits you and we match you with a teacher based on your goals, preferred language and gender preference. You receive three full-length classes at no cost — no card details required. After the third class your teacher shares an honest assessment and a suggested starting point, and you decide whether to enrol.',
  },
  {
    id: 'f2',
    category: 'General',
    question: 'Do I need any prior knowledge of Arabic?',
    answer:
      'Not at all. A large share of our students begin without recognising a single Arabic letter. The Noorani Qaida course is designed exactly for that starting point, and lessons are explained in English, Urdu, Arabic or French depending on what you are most comfortable with.',
  },
  {
    id: 'f3',
    category: 'General',
    question: 'Can I choose a female teacher?',
    answer:
      'Yes. Sisters and children may request a female instructor and we will always honour that request. All our female teachers hold formal Hifz or Alimah qualifications, and classes remain strictly one-to-one and private.',
  },
  {
    id: 'f4',
    category: 'Classes',
    question: 'What software do I need for the classes?',
    answer:
      'Classes run over Zoom, Google Meet or Skype — whichever you already use. You need a stable internet connection, a headset or speakers, and a device with a screen. Your teacher shares a digital Mushaf on screen, so you do not need to buy any materials to get started.',
  },
  {
    id: 'f5',
    category: 'Classes',
    question: 'Are the classes one-to-one or in groups?',
    answer:
      'Every standard class is one-to-one, so the full lesson is dedicated to a single student. Families who prefer siblings to study together can request a shared session, and we also arrange small group classes on request for three or more students.',
  },
  {
    id: 'f6',
    category: 'Classes',
    question: 'What happens if I miss a class?',
    answer:
      'Let us know at least four hours in advance and the class is rescheduled at no cost. Monthly plan students receive one free make-up class per month; quarterly and family plan students have unlimited make-up classes.',
  },
  {
    id: 'f7',
    category: 'Classes',
    question: 'Can I change my teacher or my schedule?',
    answer:
      'Yes, at any point and without giving a reason. Progress depends on the student being comfortable, so if the fit is not right we will rematch you within two working days. Schedule changes are handled by your academic advisor over email or WhatsApp.',
  },
  {
    id: 'f8',
    category: 'Classes',
    question: 'How long until I see real progress?',
    answer:
      'Most beginners read joined Arabic words within six to eight weeks of consistent three-lessons-per-week study. Fluent Mushaf reading typically takes eight to fourteen months. You receive a written progress report so improvement is measured, not guessed.',
  },
  {
    id: 'f9',
    category: 'Pricing',
    question: 'How much do classes cost?',
    answer:
      'Plans start at $45 per month for twelve one-to-one classes. The quarterly plan works out cheaper per lesson and includes longer sessions, and the family plan covers up to four students from $199 per month. Full details are on the pricing page.',
  },
  {
    id: 'f10',
    category: 'Pricing',
    question: 'Is there a registration or setup fee?',
    answer:
      'No. There is no registration fee, no setup fee and no charge for study materials. You pay only for the plan you choose, and you can cancel or pause it at any time.',
  },
  {
    id: 'f11',
    category: 'Pricing',
    question: 'Which payment methods do you accept?',
    answer:
      'We accept all major credit and debit cards, PayPal, and direct bank transfer. Payments are processed through an encrypted payment provider — we never store your card details on our servers.',
  },
  {
    id: 'f12',
    category: 'Pricing',
    question: 'Do you offer discounts or financial support?',
    answer:
      'Yes. Family plans reduce the per-student cost by up to 24%, and we hold a limited number of subsidised places each term for students in genuine financial need. Contact our admissions team and we will discuss the options confidentially.',
  },
  {
    id: 'f13',
    category: 'Technical',
    question: 'What if my internet connection drops during a class?',
    answer:
      'Your teacher will wait and attempt to reconnect for up to ten minutes. If the connection cannot be restored, the remaining time is added to your next lesson or rescheduled as a full make-up class at no extra charge.',
  },
  {
    id: 'f14',
    category: 'Technical',
    question: 'Can my child study on a tablet or phone?',
    answer:
      'Yes. Classes work on tablets, phones, laptops and desktops. For younger children we recommend a tablet or laptop, since a larger screen makes the shared Mushaf much easier to follow.',
  },
  {
    id: 'f15',
    category: 'Technical',
    question: 'Are classes recorded?',
    answer:
      'Classes are not recorded by default, to protect student privacy. If you would like recordings for revision, ask your teacher and we will enable them for your account with written consent from the parent or adult student.',
  },
];

/** Shortened list used by the homepage FAQ section. */
export const homepageFaqs = faqs.filter((faq) =>
  ['f1', 'f2', 'f3', 'f5', 'f9', 'f10'].includes(faq.id),
);

export const faqCategories = ['General', 'Classes', 'Pricing', 'Technical'] as const;
