'use client';

import { Loader2, Send } from 'lucide-react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';

import { Button } from '@/components/ui/button';
import { FormAlert, HoneypotField, Input, Select, Textarea } from '@/components/ui/form-field';
import { submitContactForm } from '@/lib/actions';
import { initialFormState } from '@/lib/form-state';
import { contactSubjects } from '@/lib/validation';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" size="lg" fullWidth disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="size-5 animate-spin" aria-hidden="true" />
          Sending your message…
        </>
      ) : (
        <>
          <Send className="size-5" aria-hidden="true" />
          Send message
        </>
      )}
    </Button>
  );
}

/**
 * Contact form.
 *
 * Progressive enhancement: the `action` is a server action, so submissions work
 * without client JavaScript. With JS, `useActionState` renders inline field
 * errors and a live-region confirmation without a full page reload.
 */
export function ContactForm() {
  const [state, formAction] = useActionState(submitContactForm, initialFormState);
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="flex flex-col gap-5" noValidate>
      <HoneypotField />

      {state.status !== 'idle' && state.message ? (
        <FormAlert status={state.status} message={state.message} />
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Full name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Sarah Ahmed"
          error={errors.name?.[0]}
        />

        <Input
          label="Email address"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email?.[0]}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Phone / WhatsApp"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+44 7700 900123"
          hint="Add a number if you would prefer a WhatsApp reply."
          error={errors.phone?.[0]}
        />

        <Select
          label="What is this about?"
          name="subject"
          required
          options={contactSubjects}
          placeholder="Choose a topic…"
          error={errors.subject?.[0]}
        />
      </div>

      <Textarea
        label="Your message"
        name="message"
        required
        rows={6}
        placeholder="Tell us the student's age, current level, and what you would like them to achieve."
        hint="The more detail you share, the more useful our first reply will be."
        error={errors.message?.[0]}
      />

      <SubmitButton />

      <p className="text-center text-xs leading-relaxed text-muted-foreground">
        By sending this message you agree to our{' '}
        <a href="/privacy-policy" className="font-medium text-primary underline underline-offset-2">
          Privacy Policy
        </a>
        . We never share your details with third parties.
      </p>
    </form>
  );
}
