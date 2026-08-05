'use client';

import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

/* -------------------------------------------------------------------------- */
/*                              Shared field shell                            */
/* -------------------------------------------------------------------------- */

interface FieldShellProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

function FieldShell({ label, htmlFor, required, hint, error, children, className }: FieldShellProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-foreground">
        {label}
        {required ? (
          <span className="ml-0.5 text-danger" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-normal text-muted-foreground">(optional)</span>
        )}
      </label>

      {children}

      {hint && !error ? (
        <p id={`${htmlFor}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p
          id={`${htmlFor}-error`}
          className="flex items-start gap-1.5 text-xs font-medium text-danger"
        >
          <AlertCircle className="mt-px size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

const controlStyles =
  'w-full rounded-2xl border bg-card px-4 text-[0.95rem] text-foreground shadow-[var(--shadow-soft)] ' +
  'transition-all duration-200 placeholder:text-muted-foreground/70 ' +
  'focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15 ' +
  'disabled:cursor-not-allowed disabled:opacity-60';

/* -------------------------------------------------------------------------- */
/*                                    Input                                   */
/* -------------------------------------------------------------------------- */

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  label: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
}

export function Input({
  label,
  hint,
  error,
  required,
  className,
  containerClassName,
  name,
  ...props
}: InputProps) {
  const reactId = useId();
  const id = name ? `field-${name}` : reactId;

  return (
    <FieldShell
      label={label}
      htmlFor={id}
      required={required}
      hint={hint}
      error={error}
      className={containerClassName}
    >
      <input
        id={id}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={cn(
          controlStyles,
          'h-12',
          error ? 'border-danger focus:border-danger focus:ring-danger/15' : 'border-input-border',
          className,
        )}
        {...props}
      />
    </FieldShell>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Textarea                                  */
/* -------------------------------------------------------------------------- */

interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {
  label: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
}

export function Textarea({
  label,
  hint,
  error,
  required,
  className,
  containerClassName,
  name,
  rows = 5,
  ...props
}: TextareaProps) {
  const reactId = useId();
  const id = name ? `field-${name}` : reactId;

  return (
    <FieldShell
      label={label}
      htmlFor={id}
      required={required}
      hint={hint}
      error={error}
      className={containerClassName}
    >
      <textarea
        id={id}
        name={name}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={cn(
          controlStyles,
          'resize-y py-3 leading-relaxed',
          error ? 'border-danger focus:border-danger focus:ring-danger/15' : 'border-input-border',
          className,
        )}
        {...props}
      />
    </FieldShell>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Select                                   */
/* -------------------------------------------------------------------------- */

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> {
  label: string;
  hint?: string;
  error?: string;
  options: readonly string[];
  placeholder?: string;
  containerClassName?: string;
}

export function Select({
  label,
  hint,
  error,
  required,
  className,
  containerClassName,
  options,
  placeholder = 'Please choose…',
  name,
  ...props
}: SelectProps) {
  const reactId = useId();
  const id = name ? `field-${name}` : reactId;

  return (
    <FieldShell
      label={label}
      htmlFor={id}
      required={required}
      hint={hint}
      error={error}
      className={containerClassName}
    >
      <div className="relative">
        <select
          id={id}
          name={name}
          required={required}
          defaultValue=""
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={cn(
            controlStyles,
            'h-12 appearance-none pr-11',
            error ? 'border-danger focus:border-danger focus:ring-danger/15' : 'border-input-border',
            className,
          )}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </FieldShell>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Radio button group                            */
/* -------------------------------------------------------------------------- */

interface RadioGroupProps {
  legend: string;
  name: string;
  options: { value: string; label: string }[];
  defaultValue?: string;
  error?: string;
  className?: string;
}

export function RadioGroup({
  legend,
  name,
  options,
  defaultValue,
  error,
  className,
}: RadioGroupProps) {
  return (
    <fieldset className={cn('flex flex-col gap-2', className)}>
      <legend className="mb-1.5 text-sm font-semibold text-foreground">{legend}</legend>

      <div className="grid grid-cols-3 gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              'relative flex cursor-pointer items-center justify-center rounded-2xl border border-input-border bg-card',
              'px-3 py-3 text-sm font-medium text-foreground transition-all duration-200',
              'hover:border-primary/50 hover:bg-primary-soft/50',
              'has-[:checked]:border-primary has-[:checked]:bg-primary-soft has-[:checked]:text-primary',
              'has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-primary/15',
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              defaultChecked={defaultValue === option.value}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>

      {error ? (
        <p className="flex items-start gap-1.5 text-xs font-medium text-danger">
          <AlertCircle className="mt-px size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

/* -------------------------------------------------------------------------- */
/*                             Form status message                            */
/* -------------------------------------------------------------------------- */

/**
 * Live region announcing submission results. `role="status"` means screen
 * readers hear the outcome without the focus being moved.
 */
export function FormAlert({ status, message }: { status: 'success' | 'error'; message: string }) {
  const isSuccess = status === 'success';
  const Icon = isSuccess ? CheckCircle2 : AlertCircle;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex items-start gap-3 rounded-2xl border p-4 text-sm',
        isSuccess
          ? 'border-success/25 bg-success-soft text-success'
          : 'border-danger/25 bg-danger-soft text-danger',
      )}
    >
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <p className="font-medium leading-relaxed">{message}</p>
    </div>
  );
}

/** Hidden honeypot input — bots complete it, humans never see it. */
export function HoneypotField() {
  return (
    <div className="absolute left-[-9999px]" aria-hidden="true">
      <label htmlFor="company-website">Company (leave blank)</label>
      <input id="company-website" type="text" name="company" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
