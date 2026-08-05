'use client';

import { CalendarCheck, Loader2 } from 'lucide-react';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';

import { Button } from '@/components/ui/button';
import {
  FormAlert,
  HoneypotField,
  Input,
  RadioGroup,
  Select,
  Textarea,
} from '@/components/ui/form-field';
import { courses } from '@/constants/courses';
import { submitTrialForm } from '@/lib/actions';
import { initialFormState } from '@/lib/form-state';
import { ageRanges, preferredTimes } from '@/lib/validation';

const courseOptions = courses.map((course) => course.title);

const teacherOptions = [
  { value: 'any', label: 'No preference' },
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
];

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" size="lg" fullWidth disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="size-5 animate-spin" aria-hidden="true" />
          Booking your trial…
        </>
      ) : (
        <>
          <CalendarCheck className="size-5" aria-hidden="true" />
          Book my 3 free classes
        </>
      )}
    </Button>
  );
}

/** Free-trial booking form — the site's primary conversion surface. */
export function TrialForm() {
  const [state, formAction] = useActionState(submitTrialForm, initialFormState);
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="flex flex-col gap-5" noValidate>
      <HoneypotField />

      {state.status !== 'idle' && state.message ? (
        <FormAlert status={state.status} message={state.message} />
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Your full name"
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
          required
          autoComplete="tel"
          placeholder="+44 7700 900123"
          error={errors.phone?.[0]}
        />

        <Input
          label="Country"
          name="country"
          type="text"
          required
          autoComplete="country-name"
          placeholder="United Kingdom"
          hint="Helps us schedule in your local time zone."
          error={errors.country?.[0]}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Select
          label="Student's age"
          name="studentAge"
          required
          options={ageRanges}
          placeholder="Select an age range…"
          error={errors.studentAge?.[0]}
        />

        <Select
          label="Course of interest"
          name="course"
          required
          options={courseOptions}
          placeholder="Select a course…"
          error={errors.course?.[0]}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Select
          label="Preferred class time"
          name="preferredTime"
          required
          options={preferredTimes}
          placeholder="Select a time window…"
          hint="Expressed in your own local time."
          error={errors.preferredTime?.[0]}
        />

        <RadioGroup
          legend="Teacher preference"
          name="teacherPreference"
          options={teacherOptions}
          defaultValue="any"
          error={errors.teacherPreference?.[0]}
        />
      </div>

      <Textarea
        label="Anything else we should know?"
        name="notes"
        rows={4}
        placeholder="For example: complete beginner, has memorised Juz Amma, or needs classes in Urdu."
        error={errors.notes?.[0]}
      />

      <SubmitButton />

      <p className="text-center text-xs leading-relaxed text-muted-foreground">
        No payment details required. Read our{' '}
        <a href="/privacy-policy" className="font-medium text-primary underline underline-offset-2">
          Privacy Policy
        </a>{' '}
        and{' '}
        <a
          href="/terms-and-conditions"
          className="font-medium text-primary underline underline-offset-2"
        >
          Terms
        </a>
        .
      </p>
    </form>
  );
}
