// First-time import into Supabase. Safe to run again: it never overwrites rows or
// files that already exist, so edits made in Supabase Studio are kept.
// `--overwrite` replaces the text of the rows in content.json, including edits made in
// Studio. Files are never replaced: upload a changed one under a new name.
// Usage: pnpm seed [--overwrite]   (reads .env.local; see .env.example)
import { readFile, readdir } from 'node:fs/promises';

import { createClient } from '@supabase/supabase-js';

const BUCKET = 'portfolio';
const CV_PATH = 'documents/cv.pdf';
const isOverwrite = process.argv.includes('--overwrite');
const TYPES = { jpg: 'image/jpeg', png: 'image/png', svg: 'image/svg+xml' };

const env = name => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing env ${name}`);
  }
  return value;
};

const supabase = createClient(env('SUPABASE_URL'), env('SUPABASE_SECRET_KEY'), {
  auth: { persistSession: false }
});

const upload = async (path, body, contentType) => {
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, body, { contentType });
  if (error && !/already exists|duplicate/i.test(error.message)) {
    throw new Error(`Upload ${path}: ${error.message}`);
  }
};

const download = async url => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Download ${url}: ${response.status}`);
  }
  return response;
};

const insert = async (table, rows) => {
  const { error } = await supabase
    .from(table)
    .upsert(rows, { ignoreDuplicates: !isOverwrite });
  if (error) {
    throw new Error(`Insert ${table}: ${error.message}`);
  }
};

const root = new URL('../supabase/seed/', import.meta.url);
const content = JSON.parse(await readFile(new URL('content.json', root)));

// Local folder -> folder in the bucket.
const FOLDERS = { icons: 'icons', images: 'projects' };
for (const [folder, target] of Object.entries(FOLDERS)) {
  for (const file of await readdir(new URL(`${folder}/`, root))) {
    const body = await readFile(new URL(`${folder}/${file}`, root));
    await upload(`${target}/${file}`, body, TYPES[file.split('.').pop()]);
  }
}

const cloud = `https://res.cloudinary.com/${env('CLOUDINARY_CLOUD_NAME')}/image/upload`;
for (const [path, source] of Object.entries(content.assets)) {
  const response = await download(`${cloud}/${source}`);
  await upload(
    path,
    await response.arrayBuffer(),
    TYPES[path.split('.').pop()]
  );
}

let cvPath = null;
if (process.env.CV_URL) {
  const response = await download(process.env.CV_URL);
  const body = Buffer.from(await response.arrayBuffer());
  // Google Drive answers 200 with an HTML page when a file is not shared.
  if (body.subarray(0, 4).toString() === '%PDF') {
    await upload(CV_PATH, body, 'application/pdf');
    cvPath = CV_PATH;
  } else {
    console.warn(`CV_URL is not a PDF. Upload it by hand to ${CV_PATH}.`);
  }
}

await insert('profile', {
  id: true,
  ...content.profile,
  email: env('CONTACT_EMAIL'),
  phone: env('CONTACT_PHONE'),
  location: env('CONTACT_LOCATION'),
  linkedin_url: env('LINKEDIN_URL'),
  // Left out when unknown, so --overwrite does not clear it.
  ...(process.env.GITHUB_URL && { github_url: process.env.GITHUB_URL }),
  ...(cvPath && { cv_path: cvPath })
});
await insert('experiences', content.experiences);
await insert('projects', content.projects);
await insert('skill_categories', content.skill_categories);
await insert('education', content.education);
console.log('Seed done.');
