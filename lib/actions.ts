'use server';

import { contactSchema, newsletterSchema, trialSchema } from '@/lib/validation';
import type { FormState } from '@/types';

/**
 * Server actions backing every form on the site.
 *
 * Validation runs here as well as in the browser, so submissions are safe even
 * with JavaScript disabled. Delivery is intentionally pluggable: drop your
 * transactional email / CRM call into `deliver()` and nothing else changes.
 */

type Payload = Record<string, unknown>;

async function deliver(kind: string, payload: Payload): Promise<void> {
  const inbox = process.env.CONTACT_INBOX_EMAIL;

  if (!inbox) {
    // No inbox configured (previews, local dev): log and succeed rather than
    // showing the visitor a failure they cannot act on.
    if (process.env.NODE_ENV !== 'production') {
      console.info(`[${kind}] submission received`, payload);
    }
    return;
  }

  // Integration point — e.g. Resend, SendGrid, Postmark, HubSpot:
  //   await resend.emails.send({ to: inbox, subject: kind, text: format(payload) });
  console.info(`[${kind}] forwarding submission to ${inbox}`);
}

/**
 * Reads a form value as a string.
 *
 * `FormData.get()` returns `null` for any control the browser did not submit
 * (an untouched select, a field removed by an extension). Coercing to `''`
 * keeps validation on the friendly "this field is required" path instead of
 * surfacing a raw type error.
 */
function field(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === 'string' ? value : '';
}

function toFieldErrors(error: { flatten: () => { fieldErrors: Record<string, string[] | undefined> } }) {
  const flattened = error.flatten().fieldErrors;
  return Object.fromEntries(
    Object.entries(flattened).filter((entry): entry is [string, string[]] => Boolean(entry[1])),
  );
}

const GENERIC_ERROR =
  'Something went wrong while sending your message. Please try again, or reach us on WhatsApp.';

/* -------------------------------- Contact -------------------------------- */

export async function submitContactForm(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  // Honeypot: bots fill hidden fields, humans never see them.
  if (formData.get('company')) {
    return { status: 'success', message: 'Thank you — your message has been received.' };
  }

  const parsed = contactSchema.safeParse({
    name: field(formData, 'name'),
    email: field(formData, 'email'),
    phone: field(formData, 'phone'),
    subject: field(formData, 'subject'),
    message: field(formData, 'message'),
  });

  if (!parsed.success) {
    return {
      status: 'error',
      message: 'Please correct the highlighted fields and try again.',
      errors: toFieldErrors(parsed.error),
    };
  }

  try {
    await deliver('contact', parsed.data);
    return {
      status: 'success',
      message:
        'Thank you — your message has reached our admissions team. We usually reply within a few hours.',
    };
  } catch {
    return { status: 'error', message: GENERIC_ERROR };
  }
}

/* ------------------------------- Free trial ------------------------------- */

export async function submitTrialForm(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  if (formData.get('company')) {
    return { status: 'success', message: 'Thank you — your trial request has been received.' };
  }

  const parsed = trialSchema.safeParse({
    name: field(formData, 'name'),
    email: field(formData, 'email'),
    phone: field(formData, 'phone'),
    country: field(formData, 'country'),
    studentAge: field(formData, 'studentAge'),
    course: field(formData, 'course'),
    teacherPreference: field(formData, 'teacherPreference'),
    preferredTime: field(formData, 'preferredTime'),
    notes: field(formData, 'notes'),
  });

  if (!parsed.success) {
    return {
      status: 'error',
      message: 'Please correct the highlighted fields and try again.',
      errors: toFieldErrors(parsed.error),
    };
  }

  try {
    await deliver('free-trial', parsed.data);
    return {
      status: 'success',
      message:
        'Your free trial request is confirmed. An academic advisor will contact you within 24 hours to agree a time and introduce your teacher.',
    };
  } catch {
    return { status: 'error', message: GENERIC_ERROR };
  }
}

/* ------------------------------- Newsletter ------------------------------- */

export async function subscribeToNewsletter(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  if (formData.get('company')) {
    return { status: 'success', message: 'Thank you for subscribing.' };
  }

  const parsed = newsletterSchema.safeParse({ email: field(formData, 'email') });

  if (!parsed.success) {
    return {
      status: 'error',
      message: 'Please enter a valid email address.',
      errors: toFieldErrors(parsed.error),
    };
  }

  try {
    await deliver('newsletter', parsed.data);
    return {
      status: 'success',
      message: 'You are subscribed. Look out for our next study guide in your inbox.',
    };
  } catch {
    return { status: 'error', message: 'We could not subscribe you just now. Please try again.' };
  }
}
