#!/usr/bin/env node
/**
 * Append a post to src/data/posts.json.
 *
 * Usage:
 *   node scripts/add-post.mjs <url> --category X --group Y [--title ...] [--snippet ...] [--tags a,b] [--image URL] [--id ID]
 *
 * Open Graph tags are fetched as a best effort. Facebook often blocks
 * unauthenticated requests; flags and graceful fallbacks win in that case.
 */

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const POSTS_PATH = path.resolve(import.meta.dirname, '../src/data/posts.json');
const FETCH_TIMEOUT_MS = 8000;

const USAGE = `Usage:
  node scripts/add-post.mjs <url> --category <name> --group <name> [options]

Required:
  <url>                 Facebook (or other) post URL
  --category <name>     Grouping category, e.g. Engineering
  --group <name>        Facebook group name

Optional:
  --title <text>        Card title (falls back to og:title, then a placeholder)
  --snippet <text>      Short description (falls back to og:description)
  --tags a,b,c          Comma-separated tags
  --image <url>         Cover image (falls back to og:image)
  --id <id>             Stable id (default: generated)
  --force               Add even if the same URL already exists
`;

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '--help' || token === '-h') {
      args.help = true;
    } else if (token === '--force') {
      args.force = true;
    } else if (token.startsWith('--')) {
      const key = token.slice(2);
      const next = argv[i + 1];
      if (next === undefined || next.startsWith('--')) {
        args[key] = true;
      } else {
        args[key] = next;
        i += 1;
      }
    } else {
      args._.push(token);
    }
  }
  return args;
}

function attr(html, names) {
  const list = Array.isArray(names) ? names : [names];
  for (const name of list) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const patterns = [
      new RegExp(
        `<meta\\b[^>]*(?:property|name|itemprop)\\s*=\\s*["']${escaped}["'][^>]*\\bcontent\\s*=\\s*["']([^"']*)["'][^>]*>`,
        'i',
      ),
      new RegExp(
        `<meta\\b[^>]*\\bcontent\\s*=\\s*["']([^"']*)["'][^>]*(?:property|name|itemprop)\\s*=\\s*["']${escaped}["'][^>]*>`,
        'i',
      ),
    ];
    for (const pattern of patterns) {
      const match = html.match(pattern);
      if (match?.[1]) return decode(match[1].trim());
    }
  }
  const title = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  return title ? decode(title[1].trim()) : '';
}

function decode(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)));
}

async function fetchOpenGraph(url) {
  const result = { title: '', snippet: '', image: '', note: '' };
  try {
    const response = await fetch(url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-GB,en;q=0.9',
      },
    });

    if (!response.ok) {
      result.note = `Open Graph fetch returned HTTP ${response.status}; using provided flags instead.`;
      return result;
    }

    const html = await response.text();
    result.title = attr(html, ['og:title', 'twitter:title', 'title']);
    result.snippet = attr(html, ['og:description', 'twitter:description', 'description']);
    result.image = attr(html, ['og:image', 'og:image:url', 'twitter:image']);

    if (!result.title && !result.snippet && !result.image) {
      result.note =
        'No Open Graph tags found (Facebook often serves a login page). Using provided flags instead.';
    } else {
      result.note = 'Filled missing fields from Open Graph tags.';
    }
  } catch (error) {
    const reason = error?.cause?.message || error?.message || 'unknown error';
    result.note = `Open Graph fetch failed (${reason}); using provided flags instead.`;
  }
  return result;
}

function parseTags(value) {
  if (!value || value === true) return [];
  return String(value)
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function fallbackTitle(url) {
  try {
    const { hostname, pathname } = new URL(url);
    const last = pathname.split('/').filter(Boolean).at(-1);
    return last ? `${hostname} · ${last}` : hostname;
  } catch {
    return 'Untitled post';
  }
}

async function loadPosts() {
  try {
    const raw = await readFile(POSTS_PATH, 'utf8');
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) {
      throw new Error('src/data/posts.json must contain a JSON array.');
    }
    return data;
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    process.stdout.write(USAGE);
    return;
  }

  const url = args.url || args._[0];
  const category = args.category;
  const group = args.group;

  if (!url || !category || !group || category === true || group === true) {
    process.stderr.write(USAGE);
    process.exitCode = 1;
    return;
  }

  try {
    // Validate URL early
    // eslint-disable-next-line no-new
    new URL(url);
  } catch {
    process.stderr.write(`Invalid URL: ${url}\n`);
    process.exitCode = 1;
    return;
  }

  const posts = await loadPosts();
  const duplicate = posts.find((post) => post.url === url);
  if (duplicate && !args.force) {
    process.stderr.write(
      `A post with this URL already exists (id: ${duplicate.id}). Re-run with --force to add another copy.\n`,
    );
    process.exitCode = 1;
    return;
  }

  process.stdout.write(`Fetching Open Graph tags from ${url} …\n`);
  const og = await fetchOpenGraph(url);

  const entry = {
    id: args.id && args.id !== true ? String(args.id) : `post-${randomUUID().slice(0, 8)}`,
    url,
    group: String(group),
    category: String(category),
    title: (args.title && args.title !== true ? String(args.title) : '') || og.title || fallbackTitle(url),
    snippet: (args.snippet && args.snippet !== true ? String(args.snippet) : '') || og.snippet || '',
    image: (args.image && args.image !== true ? String(args.image) : '') || og.image || '',
    tags: parseTags(args.tags),
    addedAt: new Date().toISOString(),
  };

  if (posts.some((post) => post.id === entry.id)) {
    process.stderr.write(`Id "${entry.id}" is already in use. Choose another --id.\n`);
    process.exitCode = 1;
    return;
  }

  posts.push(entry);
  await writeFile(POSTS_PATH, `${JSON.stringify(posts, null, 2)}\n`, 'utf8');

  process.stdout.write(`${og.note}\n`);
  process.stdout.write(`Added ${entry.id} to ${path.relative(process.cwd(), POSTS_PATH)}\n`);
  process.stdout.write(`${JSON.stringify(entry, null, 2)}\n`);
}

main().catch((error) => {
  process.stderr.write(`${error.message || error}\n`);
  process.exitCode = 1;
});
