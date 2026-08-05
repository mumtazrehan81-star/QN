import type { Course } from '@/types';

export const courses: Course[] = [
  {
    slug: 'noorani-qaida',
    title: 'Noorani Qaida',
    shortDescription:
      'The foundation course. Learn Arabic letters, their sounds, and how to join them into words with confidence.',
    description:
      'Noorani Qaida is where every Quran journey begins. Over structured one-to-one lessons your teacher builds letter recognition, correct articulation points (Makharij), and the joining rules that make reading the Quran possible. Lessons stay short, focused and encouraging, so beginners of any age make visible progress from week one.',
    image: '/images/courses/noorani-qaida.jpg',
    duration: '3–4 months',
    level: 'Beginner',
    languages: ['English', 'Urdu', 'Arabic'],
    lessonsPerWeek: '3 lessons / week',
    ageGroup: 'Ages 5+ and adults',
    featured: true,
    outcomes: [
      'Recognise and pronounce all 28 Arabic letters accurately',
      'Apply the correct articulation points for each letter',
      'Read joined words and short verses without help',
      'Build the confidence to open the Mushaf and begin reciting',
    ],
    curriculum: [
      { title: 'Letters & sounds', detail: 'Individual letter recognition, shapes and Makharij drills.' },
      { title: 'Harakat & vowels', detail: 'Fatha, Kasra, Damma, Tanween and Sukoon with reading practice.' },
      { title: 'Joining letters', detail: 'Initial, medial and final letter forms combined into words.' },
      { title: 'Madd & extension', detail: 'Natural elongation rules applied to real Quranic words.' },
      { title: 'First verses', detail: 'Guided reading of short Surahs from Juz Amma.' },
    ],
  },
  {
    slug: 'quran-recitation',
    title: 'Quran Recitation (Nazra)',
    shortDescription:
      'Read the Quran fluently from the Mushaf with correct pronunciation, rhythm and pace.',
    description:
      'Nazra classes take you from hesitant reading to fluent, melodious recitation. Your teacher listens to every line, corrects pronunciation in real time, and gradually increases your reading portion. Weekly progress notes keep parents and adult learners informed about exactly which pages have been completed.',
    image: '/images/courses/quran-recitation.jpg',
    duration: '8–14 months',
    level: 'Intermediate',
    languages: ['English', 'Urdu', 'Arabic', 'French'],
    lessonsPerWeek: '3–5 lessons / week',
    ageGroup: 'Ages 7+ and adults',
    featured: true,
    outcomes: [
      'Read any page of the Mushaf independently',
      'Maintain correct pronunciation at a natural reading pace',
      'Recognise and pause correctly at waqf signs',
      'Complete a full recitation of the Quran with teacher supervision',
    ],
    curriculum: [
      { title: 'Fluency drills', detail: 'Daily reading portions with immediate correction.' },
      { title: 'Waqf & pausing', detail: 'Stop signs, breath control and meaningful pausing.' },
      { title: 'Juz Amma', detail: 'Complete reading of the 30th Juz with revision.' },
      { title: 'Full Mushaf reading', detail: 'Progressive completion of all 30 Juz.' },
      { title: 'Recitation polish', detail: 'Rhythm, tone and confidence for leading prayer.' },
    ],
  },
  {
    slug: 'tajweed-mastery',
    title: 'Tajweed Mastery',
    shortDescription:
      'Master the rules that beautify recitation — Ghunnah, Idgham, Ikhfa, Qalqalah and more.',
    description:
      'Taught by Ijazah-holding Qaris, this course moves beyond theory. Every rule is introduced, demonstrated, then practised on live Quranic text until it becomes second nature. Advanced students may continue towards an Ijazah pathway with a certified Sanad-holding instructor.',
    image: '/images/courses/tajweed-mastery.jpg',
    duration: '6–10 months',
    level: 'Advanced',
    languages: ['English', 'Arabic', 'Urdu'],
    lessonsPerWeek: '2–3 lessons / week',
    ageGroup: 'Ages 10+ and adults',
    featured: true,
    outcomes: [
      'Apply every major Tajweed rule without prompting',
      'Identify and self-correct recitation mistakes',
      'Recite with the measured Tarteel described in the Quran',
      'Prepare for an Ijazah assessment with a qualified Sanad holder',
    ],
    curriculum: [
      { title: 'Makharij in depth', detail: 'The 17 articulation points and their qualities.' },
      { title: 'Noon & Meem rules', detail: 'Izhar, Idgham, Iqlab, Ikhfa and Ghunnah timing.' },
      { title: 'Madd categories', detail: 'Obligatory, permissible and necessary elongations.' },
      { title: 'Qalqalah & Ra rules', detail: 'Echoing letters and heavy/light pronunciation.' },
      { title: 'Ijazah preparation', detail: 'Continuous recitation assessment and Sanad pathway.' },
    ],
  },
  {
    slug: 'quran-memorisation',
    title: 'Quran Memorisation (Hifz)',
    shortDescription:
      'A structured Hifz programme with daily new lessons, revision cycles and progress tracking.',
    description:
      'Our Hifz programme balances new memorisation (Sabaq), recent revision (Sabqi) and long-term revision (Manzil) so that memorised portions stay strong. Each student receives a personalised memorisation plan matched to their pace, school schedule and family commitments.',
    image: '/images/courses/quran-memorisation.jpg',
    duration: '2–4 years',
    level: 'All Levels',
    languages: ['English', 'Urdu', 'Arabic'],
    lessonsPerWeek: '5 lessons / week',
    ageGroup: 'Ages 7+ and adults',
    featured: true,
    outcomes: [
      'Memorise with a proven Sabaq–Sabqi–Manzil routine',
      'Retain previously memorised Juz through structured revision',
      'Maintain Tajweed accuracy while memorising',
      'Track completed pages through a shared monthly report',
    ],
    curriculum: [
      { title: 'Memorisation readiness', detail: 'Fluency assessment and personalised pacing plan.' },
      { title: 'Sabaq (new lesson)', detail: 'Daily new portion with teacher-led repetition.' },
      { title: 'Sabqi (recent revision)', detail: 'Consolidating the last seven days of memorisation.' },
      { title: 'Manzil (old revision)', detail: 'Rotating revision of all completed Juz.' },
      { title: 'Completion & Khatm', detail: 'Final assessment and certificate of completion.' },
    ],
  },
  {
    slug: 'islamic-studies',
    title: 'Islamic Studies',
    shortDescription:
      'Aqeedah, Fiqh, Seerah, daily duas and Islamic manners taught in a clear, age-appropriate way.',
    description:
      'A complete companion to Quran study. Students learn the fundamentals of belief, how to pray correctly, the life of the Prophet ﷺ, and the supplications that shape a Muslim day. Lessons use plain English, real-life examples and gentle discussion rather than rote learning.',
    image: '/images/courses/islamic-studies.jpg',
    duration: '6 months',
    level: 'All Levels',
    languages: ['English', 'Urdu'],
    lessonsPerWeek: '2 lessons / week',
    ageGroup: 'Ages 6+ and adults',
    featured: true,
    outcomes: [
      'Understand the pillars of Iman and Islam with confidence',
      'Perform Wudu and Salah correctly, step by step',
      'Learn 40+ authentic daily duas with meanings',
      'Connect the Seerah to everyday character and manners',
    ],
    curriculum: [
      { title: 'Aqeedah essentials', detail: 'Belief in Allah, the angels, books, messengers and the hereafter.' },
      { title: 'Fiqh of worship', detail: 'Purification, prayer, fasting, zakat and hajj basics.' },
      { title: 'Seerah', detail: 'The life of the Prophet ﷺ and lessons for today.' },
      { title: 'Daily duas', detail: 'Morning, evening, meal and travel supplications.' },
      { title: 'Akhlaq', detail: 'Honesty, kindness to parents, and manners of speech.' },
    ],
  },
  {
    slug: 'quran-for-kids',
    title: 'Quran for Kids',
    shortDescription:
      'Patient, playful one-to-one lessons designed to keep children aged 4–12 engaged and progressing.',
    description:
      'Children learn differently, so this programme is built around short attention spans and positive reinforcement. Teachers use interactive whiteboards, reward charts and story-led explanations. Parents receive a short summary after every class and can join the session at any time.',
    image: '/images/courses/quran-for-kids.jpg',
    duration: 'Ongoing',
    level: 'Beginner',
    languages: ['English', 'Urdu', 'Arabic'],
    lessonsPerWeek: '3 lessons / week',
    ageGroup: 'Ages 4–12',
    featured: true,
    outcomes: [
      'Build a positive, lifelong relationship with the Quran',
      'Learn letters and short Surahs through interactive activities',
      'Develop consistent study habits with reward-based motivation',
      'Keep parents informed with a summary after every lesson',
    ],
    curriculum: [
      { title: 'Playful phonics', detail: 'Letter sounds taught through games and visuals.' },
      { title: 'Short Surahs', detail: 'Memorising Juz Amma with rhythm and repetition.' },
      { title: 'Prayer basics', detail: 'Wudu and Salah taught step by step.' },
      { title: 'Good manners', detail: 'Kindness, honesty and respect through Prophetic stories.' },
      { title: 'Reward milestones', detail: 'Certificates and badges at every completed stage.' },
    ],
  },
];

/** Courses shown on the homepage grid. */
export const featuredCourses = courses.filter((course) => course.featured);

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}
