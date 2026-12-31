'use server';

import { requireEnv } from '@lib/env';

import { SubmitStatus } from './constants';

import type { InquiryErrors } from '@functions/submit-inquiry/inquiry';

const TIMEOUT_MS = 45_000;

export interface ISubmitResult {
  status: SubmitStatus;
  errors?: InquiryErrors;
}

/** Passes the form on. The Edge Function does every check, so the VPS holds no secret. */
export const submitInquiry = async (form: FormData): Promise<ISubmitResult> => {
  try {
    const response = await fetch(
      `${requireEnv('SUPABASE_URL')}/functions/v1/submit-inquiry`,
      {
        method: 'POST',
        headers: { apikey: requireEnv('SUPABASE_PUBLISHABLE_KEY') },
        body: form,
        signal: AbortSignal.timeout(TIMEOUT_MS)
      }
    );
    if (response.ok) {
      return { status: SubmitStatus.Sent };
    }
    if (response.status === 403) {
      return { status: SubmitStatus.NotVerified };
    }
    if (response.status === 422) {
      const { errors } = await response.json();
      return { status: SubmitStatus.Invalid, errors };
    }
    console.error(`submit-inquiry answered ${response.status}`);
  } catch (error) {
    console.error('submit-inquiry failed:', error);
  }
  return { status: SubmitStatus.Failed };
};
