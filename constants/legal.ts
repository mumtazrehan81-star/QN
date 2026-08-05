export interface LegalSection {
  id: string;
  title: string;
  paragraphs?: string[];
  list?: string[];
}

/** Last substantive revision, shown at the top of both legal pages. */
export const legalUpdatedAt = '2026-01-15';

export const privacySections: LegalSection[] = [
  {
    id: 'introduction',
    title: '1. Introduction',
    paragraphs: [
      'Noor Quran Academy ("we", "us", "our") provides online Quran education to students worldwide. This policy explains what personal information we collect, why we collect it, how we use it, and the choices you have.',
      'This policy applies to our website, our booking forms and the administration of your classes. It does not apply to third-party sites we link to, which publish their own policies.',
    ],
  },
  {
    id: 'information-we-collect',
    title: '2. Information we collect',
    paragraphs: ['We collect only what we need to arrange and deliver your classes:'],
    list: [
      'Contact details — name, email address, phone or WhatsApp number, and country.',
      'Student details — age range, current level, course of interest, teacher preference and preferred class times.',
      'Correspondence — messages you send us by form, email or WhatsApp, and our replies.',
      'Billing information — plan selected and payment status. Card numbers are handled entirely by our payment provider and never reach our servers.',
      'Technical data — anonymised page analytics such as pages viewed and approximate region, used to improve the site.',
    ],
  },
  {
    id: 'how-we-use-information',
    title: '3. How we use your information',
    list: [
      'To match you with a suitable teacher and schedule your classes.',
      'To send confirmations, reminders, progress reports and invoices.',
      'To answer your questions and provide academic and technical support.',
      'To process payments and maintain accurate financial records.',
      'To send educational newsletters, where you have subscribed. Every email includes a one-click unsubscribe link.',
      'To improve the website, our courses and our teaching quality.',
    ],
  },
  {
    id: 'legal-basis',
    title: '4. Legal basis for processing',
    paragraphs: [
      'Where the UK GDPR or EU GDPR applies, we process personal data on the basis of contract (to deliver classes you have requested), legitimate interests (to run and improve the academy), consent (for marketing emails, which you may withdraw at any time), and legal obligation (to retain financial records).',
    ],
  },
  {
    id: 'children',
    title: '5. Children’s privacy',
    paragraphs: [
      'Many of our students are children. Accounts are always created and controlled by a parent or legal guardian, who provides consent on the child’s behalf and may review, correct or delete their child’s information at any time.',
      'We do not knowingly collect personal information directly from a child without parental consent, and we never use a child’s data for marketing purposes.',
    ],
  },
  {
    id: 'class-recordings',
    title: '6. Class recordings',
    paragraphs: [
      'Classes are not recorded by default. Recording is enabled only at the written request of the adult student or the parent of a minor, is used solely for that student’s revision, and can be switched off again at any time.',
    ],
  },
  {
    id: 'sharing',
    title: '7. Sharing your information',
    paragraphs: [
      'We do not sell personal data, and we never share it for third-party advertising. We share information only with:',
    ],
    list: [
      'Your assigned teacher and academic advisor, so they can deliver your classes.',
      'Our payment provider, to process transactions securely.',
      'Service providers who host our website and deliver our transactional email, under contractual confidentiality obligations.',
      'Authorities, where disclosure is required by law.',
    ],
  },
  {
    id: 'retention',
    title: '8. Data retention',
    paragraphs: [
      'We keep enrolment and progress records for as long as you are an active student, and for up to three years afterwards so that a returning student’s history is available. Financial records are retained for seven years where tax law requires it. Enquiry data from visitors who never enrol is deleted after twelve months.',
    ],
  },
  {
    id: 'your-rights',
    title: '9. Your rights',
    paragraphs: [
      'Depending on where you live, you may have the right to access, correct, delete, restrict or port your personal data, and to object to certain processing. To exercise any of these rights, email us and we will respond within thirty days.',
    ],
  },
  {
    id: 'security',
    title: '10. Security',
    paragraphs: [
      'Data is transmitted over encrypted connections and stored on access-controlled systems. Teachers and staff receive data-protection training and can only see the records of students they work with. No system is perfectly secure, but we review our practices regularly and will notify affected users promptly in the event of a breach.',
    ],
  },
  {
    id: 'cookies',
    title: '11. Cookies',
    paragraphs: [
      'We use a small number of essential cookies to remember your theme preference and to keep forms working correctly. We do not use advertising or cross-site tracking cookies. Analytics, where enabled, is configured to collect anonymised data only.',
    ],
  },
  {
    id: 'changes',
    title: '12. Changes to this policy',
    paragraphs: [
      'We may update this policy as our services evolve. The revision date at the top of this page always reflects the latest version, and material changes will be communicated by email to active students.',
    ],
  },
];

export const termsSections: LegalSection[] = [
  {
    id: 'agreement',
    title: '1. Agreement to these terms',
    paragraphs: [
      'These Terms and Conditions govern your use of the Noor Quran Academy website and your enrolment in our classes. By booking a trial, enrolling, or otherwise using our services, you agree to them.',
      'Where the student is under eighteen, these terms are entered into by a parent or legal guardian on the student’s behalf.',
    ],
  },
  {
    id: 'services',
    title: '2. Our services',
    paragraphs: [
      'We provide live, one-to-one online Quran and Islamic Studies classes delivered by certified teachers over widely available video-conferencing software. Classes are scheduled by agreement between the student and the academy.',
      'We reserve the right to modify course content and structure to improve teaching quality, and will give notice of any change that materially affects an enrolled student.',
    ],
  },
  {
    id: 'free-trial',
    title: '3. Free trial classes',
    list: [
      'New students receive up to three free trial classes, subject to teacher availability.',
      'No payment details are required to book a trial, and the trial does not convert automatically into a paid plan.',
      'The free trial is limited to one per student. We may decline additional trial requests from the same household.',
      'Trial classes must be attended within thirty days of booking or the allocation lapses.',
    ],
  },
  {
    id: 'enrolment-fees',
    title: '4. Enrolment and fees',
    list: [
      'Fees are stated on our pricing page and are payable in advance for each billing period.',
      'There is no registration fee and no charge for study materials.',
      'Prices may change, but any change will be notified at least thirty days in advance and will never affect a period already paid for.',
      'Payment is accepted by card, PayPal or bank transfer through our payment provider.',
    ],
  },
  {
    id: 'attendance',
    title: '5. Attendance, cancellation and make-up classes',
    list: [
      'Please give at least four hours’ notice to reschedule a class at no cost.',
      'Monthly plan students receive one free make-up class per month; quarterly and family plans include unlimited make-up classes.',
      'Classes missed without notice are treated as delivered and are not refunded.',
      'If a teacher is unable to attend, the class is always rescheduled or credited in full.',
      'If a technical failure ends a class early, the remaining time is added to your next lesson or rescheduled at no charge.',
    ],
  },
  {
    id: 'refunds',
    title: '6. Cancellation and refunds',
    list: [
      'You may cancel your plan at any time; cancellation takes effect at the end of the current billing period.',
      'Unused classes within a paid period are refunded on a pro-rata basis when at least seven days remain in that period.',
      'Refund requests are processed within ten working days to the original payment method.',
      'Plans may be paused for up to two months per year, for example during exams or travel.',
    ],
  },
  {
    id: 'conduct',
    title: '7. Student and parent conduct',
    paragraphs: [
      'We ask that students attend punctually, prepared, and in a quiet space where they can concentrate. Teachers and students are expected to treat one another with courtesy and respect at all times.',
      'We may suspend or terminate an account, without refund of the current period, in cases of abusive behaviour, harassment, or repeated disruption of classes.',
    ],
  },
  {
    id: 'teacher-changes',
    title: '8. Teacher allocation and changes',
    paragraphs: [
      'Teachers are assigned based on your stated goals, language and gender preference. You may request a different teacher at any time and without giving a reason; we will normally rematch you within two working days.',
      'Occasionally we may need to reassign a teacher due to illness or scheduling constraints. We will always notify you in advance and match the replacement to your original preferences.',
    ],
  },
  {
    id: 'intellectual-property',
    title: '9. Intellectual property',
    paragraphs: [
      'All course materials, worksheets, progress templates and website content are the property of Noor Quran Academy and are provided for the personal, non-commercial use of enrolled students. They may not be redistributed, resold or published without written permission.',
    ],
  },
  {
    id: 'liability',
    title: '10. Limitation of liability',
    paragraphs: [
      'We deliver our classes with reasonable skill and care, but we cannot guarantee a specific rate of academic progress, as outcomes depend substantially on student practice and attendance.',
      'To the fullest extent permitted by law, our total liability arising from our services is limited to the fees paid by you in the three months preceding the claim. Nothing in these terms excludes liability that cannot lawfully be excluded.',
    ],
  },
  {
    id: 'privacy-terms',
    title: '11. Privacy',
    paragraphs: [
      'Our handling of personal data is described in our Privacy Policy, which forms part of these terms.',
    ],
  },
  {
    id: 'governing-law',
    title: '12. Governing law and changes',
    paragraphs: [
      'These terms are governed by the laws of the State of Delaware, United States, without regard to conflict-of-law rules. We may update them from time to time; the revision date above reflects the current version, and material changes are communicated by email to active students.',
    ],
  },
];
