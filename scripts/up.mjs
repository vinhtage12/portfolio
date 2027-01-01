#!/usr/bin/env node
// Builds and starts the app from source on this machine. The build takes the GitHub Packages token from
// NPM_TOKEN: use the gh login when there is one, otherwise Compose reads NPM_TOKEN from .env.
import { spawnSync } from 'node:child_process';

const env = { ...process.env };
if (!env.NPM_TOKEN) {
  const gh = spawnSync('gh', ['auth', 'token', '--hostname', 'github.com'], {
    encoding: 'utf8'
  });
  if (gh.status === 0) {
    env.NPM_TOKEN = gh.stdout.trim();
  }
}

const up = spawnSync('docker', ['compose', 'up', '-d', '--build'], {
  env,
  stdio: 'inherit'
});
process.exit(up.status ?? 1);
