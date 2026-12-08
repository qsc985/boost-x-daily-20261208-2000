// Entry program for the make.fun bounty boost-x-daily-20261208-2000.
//
// The entry itself is the X posts listed in POSTS.json: up to four quote
// posts from one public account, each answering a different post of
// @makefunai's pool. This program does the only job the bounty asks of it —
// it reads POSTS.json out of the repository, checks that it is shaped the
// way the house expects, and hands an identical copy to the output
// directory. It needs no network and nothing beyond Node's standard library,
// so the grader can run it twice and get the same bytes both times.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const FILE_NAME = 'POSTS.json';

// An X post address, as X's Share button gives it. The id is digits only;
// anything after it (a query string or a fragment) is read past by the
// house, so the pattern below stops at the digits.
const POST_ADDRESS = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+(\/.*)?$/;

function loadPostList(botDir: string): string {
  const raw = readFileSync(join(botDir, FILE_NAME), 'utf8');
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error(`${FILE_NAME} is not valid JSON`);
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error(`${FILE_NAME} must be a JSON object with a "posts" array`);
  }
  const posts = (parsed as Record<string, unknown>).posts;
  if (!Array.isArray(posts)) {
    throw new Error(`${FILE_NAME} must hold a "posts" array`);
  }
  if (posts.length > 4) {
    throw new Error(`at most 4 posts may be listed, got ${posts.length}`);
  }
  const seen = new Set<string>();
  for (const entry of posts) {
    if (typeof entry !== 'string' || !POST_ADDRESS.test(entry)) {
      throw new Error(`not an X post address: ${String(entry)}`);
    }
    // The house reads a repeated post once, so a duplicate only wastes one
    // of the four slots; refuse it here instead of shipping it.
    const id = entry.match(/\/status\/(\d+)/)?.[1] ?? '';
    if (!/^\d+$/.test(id) || seen.has(id)) {
      throw new Error(`duplicate or malformed post id in ${FILE_NAME}: ${entry}`);
    }
    seen.add(id);
  }
  return raw;
}

function main(): void {
  const source = loadPostList(BOT_DIR);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, FILE_NAME), source);
}

try {
  main();
} catch (err) {
  console.error(`main.ts failed: ${(err as Error).message}`);
  process.exit(1);
}
