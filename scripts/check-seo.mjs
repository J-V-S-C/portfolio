import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

async function freePort() {
  const server = createServer();
  await new Promise((done, reject) => server.once('error', reject).listen(0, '127.0.0.1', done));
  const { port } = server.address();
  await new Promise((done) => server.close(done));
  return port;
}

const EXPECTED_ORIGIN = 'https://joaocortabitart.vercel.app';

const routes = [
  '/',
  '/projects/masterme',
  '/projects/commerce-copilot',
  '/projects/nersec-controller',
  '/projects/youcourse',
  '/projects/clinical-simulator',
  '/projects/ctgrana',
  '/about',
  '/contact',
];

function extractMatch(html, regex) {
  const match = html.match(regex);
  return match ? match[1].trim() : '';
}

function hasSkippedHeadings(html) {
  const levels = [...html.matchAll(/<h([1-6])[\s>]/gi)].map((m) => Number(m[1]));
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] - levels[i - 1] > 1) return true;
  }
  return false;
}

const port = await freePort();
const origin = `http://127.0.0.1:${port}`;
const next = spawn(
  process.execPath,
  [resolve('node_modules/next/dist/bin/next'), 'start', '--hostname', '127.0.0.1', '--port', String(port)],
  { stdio: ['ignore', 'pipe', 'pipe'] },
);

let serverOutput = '';
next.stdout.on('data', (chunk) => (serverOutput += chunk.toString()));
next.stderr.on('data', (chunk) => (serverOutput += chunk.toString()));

try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt++) {
    if (next.exitCode !== null) throw new Error(`Next exited early:\n${serverOutput}`);
    try {
      const res = await fetch(origin, { signal: AbortSignal.timeout(1000) });
      if (res.ok) {
        ready = true;
        break;
      }
    } catch {
      /* Wait for server */
    }
    await delay(500);
  }
  if (!ready) throw new Error(`Next did not become ready:\n${serverOutput}`);

  let totalScore = 0;
  let maxScore = 0;
  let failedChecks = 0;
  const seenTitles = new Set();
  const seenDescriptions = new Set();
  const checkedOgImages = new Map();

  for (const path of routes) {
    const res = await fetch(`${origin}${path}`, { signal: AbortSignal.timeout(5000) });
    const html = await res.text();

    const title = extractMatch(html, /<title>([^<]+)<\/title>/i);
    const desc =
      extractMatch(html, /<meta\s+name="description"\s+content="([^"]+)"/i) ||
      extractMatch(html, /<meta\s+content="([^"]+)"\s+name="description"/i);
    const canonical =
      extractMatch(html, /<link\s+rel="canonical"\s+href="([^"]+)"/i) ||
      extractMatch(html, /<link\s+href="([^"]+)"\s+rel="canonical"/i);
    const ogTitle =
      extractMatch(html, /<meta\s+property="og:title"\s+content="([^"]+)"/i) ||
      extractMatch(html, /<meta\s+content="([^"]+)"\s+property="og:title"/i);
    const ogDesc =
      extractMatch(html, /<meta\s+property="og:description"\s+content="([^"]+)"/i) ||
      extractMatch(html, /<meta\s+content="([^"]+)"\s+property="og:description"/i);
    const ogImage =
      extractMatch(html, /<meta\s+property="og:image"\s+content="([^"]+)"/i) ||
      extractMatch(html, /<meta\s+content="([^"]+)"\s+property="og:image"/i);
    const twitterCard =
      extractMatch(html, /<meta\s+name="twitter:card"\s+content="([^"]+)"/i) ||
      extractMatch(html, /<meta\s+content="([^"]+)"\s+name="twitter:card"/i);

    let ogImageOk = false;
    if (ogImage) {
      const localOgUrl = ogImage.startsWith(EXPECTED_ORIGIN)
        ? `${origin}${ogImage.slice(EXPECTED_ORIGIN.length)}`
        : ogImage.startsWith('/')
          ? `${origin}${ogImage}`
          : ogImage;
      if (!checkedOgImages.has(localOgUrl)) {
        try {
          const imgRes = await fetch(localOgUrl, { signal: AbortSignal.timeout(5000) });
          const ctype = imgRes.headers.get('content-type') || '';
          checkedOgImages.set(localOgUrl, imgRes.ok && ctype.startsWith('image/'));
        } catch {
          checkedOgImages.set(localOgUrl, false);
        }
      }
      ogImageOk = checkedOgImages.get(localOgUrl);
    }

    const jsonLdMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    let validJsonLd = jsonLdMatches.length > 0;
    for (const m of jsonLdMatches) {
      try {
        JSON.parse(m[1]);
      } catch {
        validJsonLd = false;
      }
    }

    const hasLang = /<html[^>]+lang="[a-z-]+"/i.test(html);
    const hasMain = /<main[\s>]/i.test(html);
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    const headingOrderOk = !hasSkippedHeadings(html);
    const imgsWithoutAlt = [...html.matchAll(/<img\b([^>]*)>/gi)].filter(
      (m) => !/\balt=/i.test(m[1]),
    ).length;

    const uniqueTitle = Boolean(title) && !seenTitles.has(title);
    const uniqueDesc = Boolean(desc) && !seenDescriptions.has(desc);
    if (title) seenTitles.add(title);
    if (desc) seenDescriptions.add(desc);

    const checks = [
      ['http200', res.status === 200],
      ['title<=60&unique', uniqueTitle && title.length <= 60],
      ['desc(50-180)&unique', uniqueDesc && desc.length >= 50 && desc.length <= 180],
      ['canonical', canonical.startsWith(EXPECTED_ORIGIN)],
      ['og:title&desc', Boolean(ogTitle) && Boolean(ogDesc)],
      ['og:image200', ogImageOk],
      ['twitter:card', Boolean(twitterCard)],
      ['json-ld', validJsonLd],
      ['html-lang&main', hasLang && hasMain],
      ['headings&alt', h1Count === 1 && headingOrderOk && imgsWithoutAlt === 0],
    ];

    const passed = checks.filter(([, ok]) => ok).length;
    totalScore += passed * 10;
    maxScore += checks.length * 10;
    const failed = checks.filter(([, ok]) => !ok).map(([name]) => name);
    if (failed.length > 0) failedChecks += failed.length;

    console.log(
      `${String(passed * 10).padStart(3)}/100  ${path.padEnd(32)} title="${title}" (${title.length}c)${
        failed.length ? `  FAIL: [${failed.join(', ')}]` : ''
      }`,
    );
  }

  const robotsRes = await fetch(`${origin}/robots.txt`);
  const robotsTxt = await robotsRes.text();
  const robotsOk = robotsRes.ok && robotsTxt.includes(`Sitemap: ${EXPECTED_ORIGIN}/sitemap.xml`);

  const sitemapRes = await fetch(`${origin}/sitemap.xml`);
  const sitemapXml = await sitemapRes.text();
  const sitemapOk =
    sitemapRes.ok &&
    routes.every((r) => sitemapXml.includes(`<loc>${EXPECTED_ORIGIN}${r === '/' ? '/' : r}</loc>`));

  const llmsRes = await fetch(`${origin}/llms.txt`);
  const llmsTxt = await llmsRes.text();
  const llmsOk = llmsRes.ok && llmsTxt.includes(EXPECTED_ORIGIN);

  console.log(`\nrobots.txt valid:  ${robotsOk ? 'PASS' : 'FAIL'}`);
  console.log(`sitemap.xml valid: ${sitemapOk ? 'PASS' : 'FAIL'}`);
  console.log(`llms.txt valid:    ${llmsOk ? 'PASS' : 'FAIL'}`);
  console.log(`Overall Technical SEO Score: ${Math.round((totalScore / maxScore) * 100)}/100 (${totalScore}/${maxScore})`);

  if (failedChecks > 0 || !robotsOk || !sitemapOk || !llmsOk) {
    process.exitCode = 1;
  }
} finally {
  next.kill('SIGTERM');
}
