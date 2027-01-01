import 'server-only';

/** Server-only. Read at request time, so one image runs in any environment. */
export const requireEnv = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing env ${name}`);
  }
  return value;
};
