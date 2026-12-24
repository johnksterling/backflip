'use strict';

const dns = require('node:dns').promises;
const net = require('node:net');
const { parseHTML } = require('linkedom');
const { Readability } = require('@mozilla/readability');

const MAX_BYTES = 2 * 1024 * 1024; // 2 MB cap per fetched page
const FETCH_TIMEOUT_MS = 8000;
const MAX_INDEXED_CHARS = 50000;

/**
 * Basic SSRF guard: reject private, loopback, link-local, and cloud metadata IPs.
 */
function isPrivateIp(ip) {
  if (!ip) return true;
  if (net.isIPv4(ip)) {
    const parts = ip.split('.').map(Number);
    const [a, b] = parts;
    if (a === 10) return true;
    if (a === 127) return true;
    if (a === 0) return true;
    if (a === 169 && b === 254) return true; // Cloud metadata 169.254.169.254
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    return false;
  }
  if (net.isIPv6(ip)) {
    const norm = ip.toLowerCase();
    if (norm === '::1' || norm === '::') return true;
    if (norm.startsWith('fc') || norm.startsWith('fd')) return true;
    if (norm.startsWith('fe80')) return true;
    if (norm.startsWith('::ffff:')) {
      return isPrivateIp(norm.slice(7));
    }
    return false;
  }
  return true;
}

async function assertSafeUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error('Invalid URL');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Only http:// and https:// URLs can be indexed');
  }
  const host = parsed.hostname.toLowerCase();
  if (host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) {
    throw new Error('Local or internal hostnames cannot be indexed');
  }
  if (net.isIP(host)) {
    if (isPrivateIp(host)) throw new Error('Private IP addresses cannot be indexed');
    return parsed;
  }
  const records = await dns.lookup(host, { all: true });
  if (!records.length) {
    throw new Error('Could not resolve hostname');
  }
  for (const rec of records) {
    if (isPrivateIp(rec.address)) {
      throw new Error('Target resolves to a private network address');
    }
  }
  return parsed;
}

function normalizeWhitespace(str) {
  return String(str || '')
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Fetches a live URL, extracts metadata + readable full-text content for FTS5.
 */
async function fetchAndExtract(rawUrl) {
  const parsed = await assertSafeUrl(rawUrl);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(parsed.toString(), {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'BackflipBot/2.0 (+https://backflip.com; personal bookmark full-text indexer)',
        'Accept': 'text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.1',
        'Accept-Language': 'en-US,en;q=0.9'
      }
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }

    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (!contentType.includes('text/html') && !contentType.includes('application/xhtml') && !contentType.includes('text/plain')) {
      throw new Error(`Unsupported content-type: ${contentType || 'unknown'}`);
    }

    // Stream with a strict byte limit
    const chunks = [];
    let totalBytes = 0;
    const reader = res.body && res.body.getReader ? res.body.getReader() : null;
    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        totalBytes += value.byteLength;
        if (totalBytes > MAX_BYTES) {
          chunks.push(value.subarray(0, value.byteLength - (totalBytes - MAX_BYTES)));
          await reader.cancel();
          break;
        }
        chunks.push(value);
      }
    } else {
      const buf = Buffer.from(await res.arrayBuffer());
      chunks.push(buf.subarray(0, MAX_BYTES));
    }

    const rawText = Buffer.concat(chunks.map(c => Buffer.from(c))).toString('utf8');

    if (contentType.includes('text/plain')) {
      const cleaned = normalizeWhitespace(rawText).slice(0, MAX_INDEXED_CHARS);
      return {
        finalUrl: res.url || parsed.toString(),
        title: parsed.hostname,
        description: cleaned.slice(0, 220),
        indexedText: cleaned
      };
    }

    const { document } = parseHTML(rawText);

    // Extract title & meta description before Readability mutates the DOM
    const ogTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content');
    const docTitle = document.querySelector('title')?.textContent;
    const metaDesc =
      document.querySelector('meta[name="description"]')?.getAttribute('content') ||
      document.querySelector('meta[property="og:description"]')?.getAttribute('content') ||
      '';

    // Remove noisy elements before fallback text extraction
    for (const sel of ['script', 'style', 'noscript', 'svg', 'iframe']) {
      for (const el of document.querySelectorAll(sel)) {
        el.remove();
      }
    }

    let readableTitle = '';
    let readableExcerpt = '';
    let readableText = '';

    try {
      const readerInstance = new Readability(document);
      const article = readerInstance.parse();
      if (article) {
        readableTitle = article.title || '';
        readableExcerpt = article.excerpt || '';
        readableText = article.textContent || '';
      }
    } catch {
      // Fall back to body text below
    }

    const fallbackText = document.body ? document.body.textContent : '';
    const bestText = normalizeWhitespace(readableText.length > 120 ? readableText : fallbackText)
      .slice(0, MAX_INDEXED_CHARS);

    const finalTitle = normalizeWhitespace(readableTitle || ogTitle || docTitle || parsed.hostname).slice(0, 240);
    const finalDescription = normalizeWhitespace(metaDesc || readableExcerpt || bestText.slice(0, 200)).slice(0, 320);

    return {
      finalUrl: res.url || parsed.toString(),
      title: finalTitle,
      description: finalDescription,
      indexedText: bestText
    };
  } finally {
    clearTimeout(timer);
  }
}

module.exports = {
  fetchAndExtract,
  assertSafeUrl
};
