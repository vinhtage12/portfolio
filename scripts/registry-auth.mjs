#!/usr/bin/env node
// One-time machine setup so pnpm can install the private @beakspoke/* packages.
// pnpm asks a token helper for the token on each run, and the helper asks the GitHub CLI, so no token is copied
// to a file and an expired one is refreshed by gh. Safe to run again.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';

const HOST = 'github.com';
const SCOPE = 'read:packages';
const HELPER_KEY = '//npm.pkg.github.com/:tokenHelper=';
const isWindows = process.platform === 'win32';

const fail = message => {
  console.error(message);
  process.exit(1);
};

const findGh = () => {
  const found = spawnSync(isWindows ? 'where' : 'which', ['gh'], {
    encoding: 'utf8'
  });
  if (found.status !== 0) {
    fail('GitHub CLI (gh) is required: https://cli.github.com');
  }
  return found.stdout.split(/\r?\n/)[0];
};

const ensureLogin = gh => {
  const status = spawnSync(gh, ['auth', 'status', '--hostname', HOST], {
    encoding: 'utf8'
  });
  const loggedIn = status.status === 0;
  if (loggedIn && `${status.stdout}${status.stderr}`.includes(SCOPE)) {
    return;
  }

  const args = ['auth', loggedIn ? 'refresh' : 'login', '--hostname', HOST];
  args.push('--scopes', SCOPE);
  if (!process.stdin.isTTY) {
    fail(`Run this first, in a terminal: gh ${args.join(' ')}`);
  }
  execFileSync(gh, args, { stdio: 'inherit' });
};

// The helper calls gh by its full path: apps started from the desktop often miss Homebrew's PATH.
const writeHelper = gh => {
  const directory = path.join(homedir(), '.local', 'bin');
  const helper = path.join(
    directory,
    isWindows ? 'gh-npm-token.cmd' : 'gh-npm-token'
  );
  const script = isWindows
    ? `@echo off\r\n<nul set /p="Bearer "\r\n"${gh}" auth token --hostname ${HOST}\r\n`
    : `#!/bin/sh\ntoken=$('${gh}' auth token --hostname ${HOST}) || exit 1\necho "Bearer $token"\n`;

  mkdirSync(directory, { recursive: true });
  writeFileSync(helper, script, { mode: 0o755 });
  return helper;
};

// Only our own line changes. An existing _authToken line stays: yarn and npm projects still read it.
const useHelper = helper => {
  const npmrc = path.join(homedir(), '.npmrc');
  const lines = existsSync(npmrc)
    ? readFileSync(npmrc, 'utf8').split(/\r?\n/)
    : [];
  const kept = lines.filter(line => line && !line.startsWith(HELPER_KEY));
  writeFileSync(npmrc, `${[...kept, `${HELPER_KEY}${helper}`].join('\n')}\n`, {
    mode: 0o600
  });
};

const gh = findGh();
ensureLogin(gh);
const helper = writeHelper(gh);
// pnpm runs the helper without quoting its path.
if (helper.includes(' ')) {
  fail(`pnpm cannot run a token helper whose path has a space: ${helper}`);
}
useHelper(helper);
console.log(`Done. pnpm now takes the GitHub token from gh through ${helper}`);
