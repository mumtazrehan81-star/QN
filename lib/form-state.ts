import type { FormState } from '@/types';

/**
 * Shared initial state for every `useActionState` call.
 *
 * This lives outside `lib/actions.ts` on purpose: a `'use server'` module may
 * only export async functions, so constants must be declared elsewhere.
 */
export const initialFormState: FormState = { status: 'idle', message: '' };
