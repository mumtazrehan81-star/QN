import type { BlogPost } from '@/types';

export const blogPosts: BlogPost[] = [
  {
    slug: 'how-to-start-learning-quran-as-an-adult',
    title: 'How to Start Learning the Quran as an Adult Beginner',
    excerpt:
      'Starting later is not starting late. A practical, judgement-free roadmap for adults who want to read the Quran but do not know where to begin.',
    category: 'Getting Started',
    author: 'Qari Yusuf Hassan',
    authorRole: 'Quran Recitation Specialist',
    publishedAt: '2026-06-18',
    readingTime: '7 min read',
    image: '/images/blog/adult-beginner.jpg',
    tags: ['Beginners', 'Adults', 'Noorani Qaida'],
    content: [
      {
        type: 'paragraph',
        text: 'The most common sentence we hear from new adult students is some version of: "I feel like I should already know this." If that thought has stopped you before, it is worth naming it honestly — embarrassment, not ability, is the single biggest reason adults delay learning to read the Quran.',
      },
      {
        type: 'paragraph',
        text: 'The good news is that adults often progress faster than children once they begin. You already understand how learning works, you can study independently between lessons, and you bring motivation that a seven-year-old simply does not have yet.',
      },
      { type: 'heading', text: 'Start with the alphabet, not the Mushaf' },
      {
        type: 'paragraph',
        text: 'It is tempting to open the Quran on day one and try to sound out a verse. Resist that. Noorani Qaida exists precisely because Arabic reading is built in layers: letter shapes, then sounds, then vowels, then joining. Skipping a layer creates habits that take months to correct later.',
      },
      { type: 'heading', text: 'A realistic first ninety days' },
      {
        type: 'list',
        items: [
          'Weeks 1–3: Recognise all 28 letters in isolation and produce their sounds correctly.',
          'Weeks 4–6: Add the short vowels — Fatha, Kasra and Damma — and read two-letter combinations.',
          'Weeks 7–9: Learn Tanween, Sukoon and Shaddah, and start reading three-letter words.',
          'Weeks 10–12: Practise joined words and read your first short Surahs from Juz Amma.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Three thirty-minute lessons a week is the pattern that works best for most working adults. It is frequent enough that nothing is forgotten between sessions, and short enough to survive a busy month.',
      },
      { type: 'heading', text: 'Choose a teacher who corrects you kindly' },
      {
        type: 'paragraph',
        text: 'Pronunciation errors need correcting immediately — but how that correction is delivered determines whether you come back next week. Use trial classes to test exactly this. A good teacher will correct you six times in one lesson and leave you feeling encouraged rather than exposed.',
      },
      {
        type: 'quote',
        text: 'The one who recites the Quran skilfully is with the noble, righteous scribes; and the one who recites it with difficulty, stumbling through it, has a double reward.',
        attribution: 'Sahih al-Bukhari & Muslim',
      },
      {
        type: 'paragraph',
        text: 'Keep that hadith close in the early weeks. Difficulty is not a sign that you should stop — it is explicitly described as a reason to continue.',
      },
    ],
  },
  {
    slug: 'tajweed-rules-every-beginner-should-know',
    title: '7 Tajweed Rules Every Beginner Should Know',
    excerpt:
      'You do not need to master all of Tajweed at once. These seven rules deliver the biggest improvement in recitation for the least effort.',
    category: 'Tajweed',
    author: 'Sheikh Abdullah Rahman',
    authorRole: 'Head of Tajweed & Ijazah',
    publishedAt: '2026-05-27',
    readingTime: '9 min read',
    image: '/images/blog/tajweed-rules.jpg',
    tags: ['Tajweed', 'Recitation', 'Beginners'],
    content: [
      {
        type: 'paragraph',
        text: 'Tajweed is often presented as an intimidating body of rules. In practice, a beginner who applies seven core rules consistently will sound dramatically better than one who half-remembers thirty.',
      },
      { type: 'heading', text: 'The seven that matter most first' },
      {
        type: 'list',
        items: [
          'Makharij — producing each letter from its correct articulation point.',
          'Ghunnah — the two-count nasal sound on Noon and Meem with Shaddah.',
          'Ikhfa — concealing Noon Sakinah before fifteen specific letters.',
          'Idgham — merging Noon Sakinah into the letters of ي ر م ل و ن.',
          'Iqlab — converting Noon Sakinah into a Meem sound before the letter Ba.',
          'Qalqalah — the echo on ق ط ب ج د when they carry Sukoon.',
          'Madd — holding elongations for their correct count rather than guessing.',
        ],
      },
      { type: 'heading', text: 'Learn the sound before the name' },
      {
        type: 'paragraph',
        text: 'Students who memorise definitions but never hear the rule applied tend to recite exactly as they did before. Reverse the order: have your teacher recite the example, imitate it until it matches, then attach the terminology. The name becomes a label for something your mouth already knows.',
      },
      { type: 'heading', text: 'Record yourself once a week' },
      {
        type: 'paragraph',
        text: 'A one-minute weekly recording is the most underrated Tajweed tool available. Listening back exposes errors that pass unnoticed while you are concentrating on reading, and it gives you an honest record of improvement across a term.',
      },
      {
        type: 'quote',
        text: 'And recite the Quran with measured recitation.',
        attribution: "Surah Al-Muzzammil, 73:4",
      },
      {
        type: 'paragraph',
        text: 'Tarteel — measured, unhurried recitation — is the goal. Speed will come on its own; accuracy will not.',
      },
    ],
  },
  {
    slug: 'helping-children-love-the-quran',
    title: 'Helping Children Love the Quran (Not Just Finish It)',
    excerpt:
      'Ten practical habits that turn Quran study from a daily argument into something children look forward to.',
    category: 'Parenting',
    author: 'Ustadha Aisha Noor',
    authorRole: 'Kids Programme Lead',
    publishedAt: '2026-05-09',
    readingTime: '6 min read',
    image: '/images/blog/children-quran.jpg',
    tags: ['Kids', 'Parenting', 'Motivation'],
    content: [
      {
        type: 'paragraph',
        text: 'Parents often measure Quran study in pages completed. Children measure it in how the half hour felt. When those two measures conflict for long enough, progress stalls — no matter how good the teacher is.',
      },
      { type: 'heading', text: 'Protect the association' },
      {
        type: 'paragraph',
        text: 'Never use Quran study as a punishment, and avoid scheduling it immediately after a conflict. The goal in the early years is not volume; it is ensuring that opening the Mushaf carries a positive emotional association that survives into adulthood.',
      },
      { type: 'heading', text: 'Ten habits that work' },
      {
        type: 'list',
        items: [
          'Keep sessions short — 30 focused minutes beats an hour of resistance.',
          'Study at the same time each day so it becomes routine, not negotiation.',
          'Sit in on the first few lessons, then give your child their own space.',
          'Praise effort and pronunciation, not just how much was covered.',
          'Let your child hear you reciting — modelling outperforms instruction.',
          'Use a visible progress chart your child updates themselves.',
          'Celebrate completed Surahs as family milestones.',
          'Explain the meaning of what they memorise, even briefly.',
          'Allow a rest day; consistency across a year matters more than daily perfection.',
          'Ask your teacher what motivates your child, and reinforce it at home.',
        ],
      },
      {
        type: 'paragraph',
        text: 'One habit is worth more than the rest combined: your own visible relationship with the Quran. Children learn what is important from what they observe, long before they learn it from what they are told.',
      },
    ],
  },
  {
    slug: 'building-a-hifz-revision-routine-that-lasts',
    title: 'Building a Hifz Revision Routine That Actually Lasts',
    excerpt:
      'Memorising is the easy part. Here is the Sabaq–Sabqi–Manzil system our Hifz students use to keep what they have memorised.',
    category: 'Memorisation',
    author: 'Sheikh Ibrahim Malik',
    authorRole: 'Hifz Programme Director',
    publishedAt: '2026-04-21',
    readingTime: '8 min read',
    image: '/images/blog/hifz-routine.jpg',
    tags: ['Hifz', 'Revision', 'Study Plan'],
    content: [
      {
        type: 'paragraph',
        text: 'Almost every student who abandons Hifz does so for the same reason: the memorised portion became impossible to hold. New memorisation kept arriving while old memorisation quietly decayed, until revision felt like starting over.',
      },
      { type: 'heading', text: 'The three-part daily structure' },
      {
        type: 'list',
        items: [
          'Sabaq — the new portion, memorised fresh each day and recited to your teacher.',
          'Sabqi — everything memorised in the last seven days, revised daily.',
          'Manzil — all previously completed Juz, revised on a fixed rotation.',
        ],
      },
      {
        type: 'paragraph',
        text: 'The proportions matter. A student memorising half a page a day should expect to spend roughly twice as long on Sabqi and Manzil combined as on the new Sabaq. If revision time is not longer than memorisation time, the routine will collapse — usually around the fifth Juz.',
      },
      { type: 'heading', text: 'Slow down before you fall behind' },
      {
        type: 'paragraph',
        text: 'When exams, travel or illness arrive, the correct response is to pause new memorisation and hold revision steady — not the reverse. A month of revision-only study costs you four pages of progress. A month of memorisation without revision can cost you a year of retention.',
      },
      {
        type: 'quote',
        text: 'Keep refreshing your knowledge of the Quran, for by Him in whose hand my soul is, it escapes faster than a camel from its tether.',
        attribution: 'Sahih al-Bukhari',
      },
    ],
  },
  {
    slug: 'choosing-an-online-quran-academy',
    title: 'How to Choose an Online Quran Academy: 9 Questions to Ask',
    excerpt:
      'Not every academy is what its homepage claims. These nine questions separate serious institutions from booking platforms.',
    category: 'Guides',
    author: 'Ustadha Maryam Siddiqui',
    authorRole: 'Senior Female Instructor',
    publishedAt: '2026-03-30',
    readingTime: '6 min read',
    image: '/images/blog/choosing-academy.jpg',
    tags: ['Guides', 'Parents', 'Choosing'],
    content: [
      {
        type: 'paragraph',
        text: 'Online Quran academies have multiplied over the last decade, and quality varies enormously. Before you enrol — anywhere, including here — ask these nine questions and judge the answers.',
      },
      {
        type: 'list',
        items: [
          'What formal qualification does my specific teacher hold?',
          'Are teachers background-checked, and how is child safety handled?',
          'Is every class genuinely one-to-one, or are group sessions substituted?',
          'Can I request a male or female teacher without justifying it?',
          'How is progress recorded and reported to me?',
          'What happens if my child and the teacher are not a good fit?',
          'Are there registration fees, material costs or hidden charges?',
          'Can I pause or cancel, and how much notice is needed?',
          'Who do I contact when something goes wrong, and how fast do they reply?',
        ],
      },
      { type: 'heading', text: 'Judge the trial, not the marketing' },
      {
        type: 'paragraph',
        text: 'A free trial is the only reliable evidence you will get. During it, watch for three things: whether the teacher corrects pronunciation immediately, whether they assess the student honestly rather than flattering them, and whether the follow-up comes from a person or an automated sales sequence.',
      },
      {
        type: 'paragraph',
        text: 'An academy confident in its teaching will tell you plainly where a student should start — even when that answer is less impressive than the parent hoped.',
      },
    ],
  },
  {
    slug: 'daily-quran-habit-for-busy-professionals',
    title: 'Building a Daily Quran Habit When You Work Full Time',
    excerpt:
      'Fifteen minutes a day, protected properly, beats two hours on a weekend you keep postponing. A realistic system for busy schedules.',
    category: 'Productivity',
    author: 'Ustadha Fatima Zahra',
    authorRole: 'Islamic Studies Instructor',
    publishedAt: '2026-02-14',
    readingTime: '5 min read',
    image: '/images/blog/daily-habit.jpg',
    tags: ['Adults', 'Habits', 'Consistency'],
    content: [
      {
        type: 'paragraph',
        text: 'Adult students rarely fail because of ability. They fail because their study time is the first thing sacrificed when a week gets difficult — and every week is eventually difficult.',
      },
      { type: 'heading', text: 'Attach study to something fixed' },
      {
        type: 'paragraph',
        text: 'Habits survive when they are anchored to events that happen regardless of motivation. Ten minutes immediately after Fajr, or immediately after your commute, will outlast any plan that depends on finding a free moment.',
      },
      { type: 'heading', text: 'Lower the bar deliberately' },
      {
        type: 'paragraph',
        text: 'Set a minimum so small it feels almost pointless — three lines a day. On good days you will exceed it comfortably. On terrible days you will still meet it, and the streak survives. Consistency compounds; intensity does not.',
      },
      {
        type: 'list',
        items: [
          'Book classes at the same time each week rather than rescheduling ad hoc.',
          'Keep a physical Mushaf visible in the room where you study.',
          'Study before opening email, never after.',
          'Track attendance on a calendar — the visible streak becomes its own motivation.',
          'Tell your teacher your realistic weekly capacity so the plan matches your life.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Fifteen honest minutes a day is around ninety hours a year. Very few students who protect that amount of time fail to reach fluent recitation.',
      },
    ],
  },
];

/** Latest three posts for the homepage blog section. */
export const latestPosts = [...blogPosts]
  .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
  .slice(0, 3);

export const blogCategories = Array.from(new Set(blogPosts.map((post) => post.category)));

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 2): BlogPost[] {
  const current = getPostBySlug(slug);
  if (!current) return blogPosts.slice(0, limit);

  return blogPosts
    .filter((post) => post.slug !== slug)
    .sort((a, b) => {
      const score = (post: BlogPost) =>
        (post.category === current.category ? 2 : 0) +
        post.tags.filter((tag) => current.tags.includes(tag)).length;
      return score(b) - score(a);
    })
    .slice(0, limit);
}
