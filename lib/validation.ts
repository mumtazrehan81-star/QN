import { z } from 'zod';

/**
 * Shared form schemas. The same definitions run on the client (for instant
 * feedback) and on the server inside the actions, so validation can never be
 * bypassed by disabling JavaScript.
 */

const name = z
  .string()
  .trim()
  .min(2, 'Please enter at least 2 characters.')
  .max(80, 'That name is too long.');

const email = z
  .string()
  .trim()
  .min(1, 'Email address is required.')
  .email('Please enter a valid email address.');

const phone = z
  .string()
  .trim()
  .min(7, 'Please enter a valid phone number.')
  .max(24, 'Please enter a valid phone number.')
  .regex(/^[+()\d\s-]+$/, 'Use digits, spaces, and + ( ) - only.');

export const contactSchema = z.object({
  name,
  email,
  phone: phone.optional().or(z.literal('')),
  subject: z
    .string()
    .trim()
    .min(3, 'Please add a short subject.')
    .max(120, 'Subject is too long.'),
  message: z
    .string()
    .trim()
    .min(20, 'Please give us at least 20 characters so we can help properly.')
    .max(2000, 'Message is too long — please keep it under 2000 characters.'),
});

export const trialSchema = z.object({
  name,
  email,
  phone,
  country: z.string().trim().min(2, 'Please tell us your country.'),
  studentAge: z.string().trim().min(1, 'Please select an age range.'),
  course: z.string().trim().min(1, 'Please choose a course.'),
  teacherPreference: z.enum(['any', 'male', 'female'], {
    errorMap: () => ({ message: 'Please choose a teacher preference.' }),
  }),
  preferredTime: z.string().trim().min(1, 'Please choose a preferred time.'),
  notes: z.string().trim().max(1000, 'Please keep notes under 1000 characters.').optional(),
});

export const newsletterSchema = z.object({ email });

export type ContactInput = z.infer<typeof contactSchema>;
export type TrialInput = z.infer<typeof trialSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;

/** Age brackets offered on the free-trial form. */
export const ageRanges = [
  '4–6 years',
  '7–9 years',
  '10–12 years',
  '13–17 years',
  '18–29 years',
  '30+ years',
] as const;

/** Time-of-day windows, expressed in the visitor's own local time. */
export const preferredTimes = [
  'Early morning (5 AM – 8 AM)',
  'Morning (8 AM – 12 PM)',
  'Afternoon (12 PM – 4 PM)',
  'Evening (4 PM – 8 PM)',
  'Night (8 PM – 11 PM)',
  'Weekends only',
] as const;

export const contactSubjects = [
  'Free trial booking',
  'Course and level advice',
  'Pricing and payments',
  'Scheduling change',
  'Technical support',
  'Something else',
] as const;
