// Called by the contact form's Server Action. Public, so the Turnstile token is
// checked before anything is stored or sent.
import { createClient } from 'npm:@supabase/supabase-js@2.121.0';

import { renderEmail } from './email.ts';
import {
  InquiryError,
  InquiryField,
  MAX_FILE_BYTES,
  TURNSTILE_FIELD,
  detectFileType,
  readFile,
  readText,
  validateInquiry
} from './inquiry.ts';

const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const RESEND_URL = 'https://api.resend.com/emails';
const BUCKET = 'jd-attachments';
const FILE_LINK_SECONDS = 7 * 24 * 60 * 60;
const REQUEST_TIMEOUT_MS = 10_000;
/** Room for the text fields and the multipart overhead. */
const MAX_BODY_BYTES = MAX_FILE_BYTES + 256 * 1024;

const requireEnv = (name: string): string => {
  const value = Deno.env.get(name);
  if (!value) {
    throw new Error(`Missing secret ${name}`);
  }
  return value;
};

// Bypasses row security: this function is the only writer of the table.
const supabase = createClient(
  requireEnv('SUPABASE_URL'),
  JSON.parse(requireEnv('SUPABASE_SECRET_KEYS')).default,
  { auth: { persistSession: false } }
);

const isHuman = async (token: string): Promise<boolean> => {
  const response = await fetch(VERIFY_URL, {
    method: 'POST',
    body: new URLSearchParams({
      secret: requireEnv('TURNSTILE_SECRET_KEY'),
      response: token
    }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  });
  const result = await response.json();
  return result.success === true;
};

const notifyOwner = async (
  id: string,
  form: FormData,
  filePath: string | null
): Promise<void> => {
  const { data: profile, error } = await supabase
    .from('profile')
    .select('email')
    .single();
  if (error) {
    throw new Error(`Load profile: ${error.message}`);
  }

  let fileUrl: string | null = null;
  if (filePath) {
    const signed = await supabase.storage
      .from(BUCKET)
      .createSignedUrl(filePath, FILE_LINK_SECONDS, { download: true });
    if (signed.error) {
      throw new Error(`Sign file link: ${signed.error.message}`);
    }
    fileUrl = signed.data.signedUrl;
  }

  const response = await fetch(RESEND_URL, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${requireEnv('RESEND_API_KEY')}`,
      'content-type': 'application/json'
    },
    body: JSON.stringify({
      from: requireEnv('MAIL_FROM'),
      to: profile.email,
      reply_to: readText(form, InquiryField.Email),
      subject: `JD mới: ${readText(form, InquiryField.RoleTitle)}`,
      html: renderEmail(form, fileUrl)
    }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  });
  if (!response.ok) {
    throw new Error(`Resend answered ${response.status}`);
  }

  const update = await supabase
    .from('recruiter_inquiries')
    .update({ email_sent_at: new Date().toISOString() })
    .eq('id', id);
  if (update.error) {
    throw new Error(`Mark as sent: ${update.error.message}`);
  }
};

Deno.serve(async request => {
  if (request.method !== 'POST') {
    return new Response(null, { status: 405 });
  }
  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) {
    return new Response(null, { status: 413 });
  }
  const form = await request.formData().catch(() => {
    return null;
  });
  if (!form) {
    return new Response(null, { status: 400 });
  }

  const token = form.get(TURNSTILE_FIELD);
  if (typeof token !== 'string' || !token || !(await isHuman(token))) {
    return new Response(null, { status: 403 });
  }
  const errors = validateInquiry(form);
  if (Object.keys(errors).length > 0) {
    return Response.json({ errors }, { status: 422 });
  }

  const id = crypto.randomUUID();
  const file = readFile(form);
  let filePath: string | null = null;
  if (file) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const type = detectFileType(bytes);
    if (!type) {
      return Response.json(
        { errors: { [InquiryField.File]: InquiryError.FileType } },
        { status: 422 }
      );
    }
    filePath = `${id}.${type.extension}`;
    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(filePath, bytes, { contentType: type.contentType });
    if (error) {
      console.error(`Store file: ${error.message}`);
      return new Response(null, { status: 500 });
    }
  }

  const { error } = await supabase.from('recruiter_inquiries').insert({
    id,
    sender_name: readText(form, InquiryField.SenderName),
    company_name: readText(form, InquiryField.CompanyName),
    email: readText(form, InquiryField.Email),
    role_title: readText(form, InquiryField.RoleTitle),
    work_mode: readText(form, InquiryField.WorkMode) || null,
    compensation: readText(form, InquiryField.Compensation) || null,
    message: readText(form, InquiryField.Message),
    jd_file_path: filePath
  });
  if (error) {
    console.error(`Store inquiry: ${error.message}`);
    if (filePath) {
      await supabase.storage.from(BUCKET).remove([filePath]);
    }
    return new Response(null, { status: 500 });
  }

  // The JD is saved, so a mail problem is not the sender's: the row keeps email_sent_at null.
  try {
    await notifyOwner(id, form, filePath);
  } catch (cause) {
    console.error(`Inquiry ${id} saved, email not sent:`, cause);
  }
  return new Response(null, { status: 204 });
});
