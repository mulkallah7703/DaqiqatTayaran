const express = require('express');

const router = express.Router();

// Source of the social totals. Local analyser by default; set ANALYSER_OVERVIEW_URL
// to https://aviationsminuteanalysis.com/api/public/overview?period=lifetime in production.
const SOURCE_URL = process.env.ANALYSER_OVERVIEW_URL || 'http://127.0.0.1:5050/api/public/overview?period=lifetime';
const CACHE_MS = 6 * 60 * 60 * 1000;
const FIELDS = ['views', 'reach', 'likes', 'comments', 'interactions'];

let cached = null;      // last successful payload
let cachedAt = 0;       // when we last tried the source
let inflight = null;

function normalize(data) {
  const out = {};
  for (const f of FIELDS) {
    const v = data ? data[f] : null;
    out[f] = typeof v === 'number' && Number.isFinite(v) ? v : null;
  }
  out.fetchedAt = data && typeof data.fetchedAt === 'string' ? data.fetchedAt : null;
  return out;
}

async function refresh() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(SOURCE_URL, { signal: controller.signal, headers: { Accept: 'application/json' } });
    if (res.status !== 200) throw new Error(`source status ${res.status}`);
    const data = await res.json();
    cached = normalize(data);
  } catch (err) {
    console.error('[social-stats] refresh failed:', err.message);
  } finally {
    clearTimeout(timer);
    cachedAt = Date.now();
  }
}

router.get('/', async (req, res) => {
  if (Date.now() - cachedAt >= CACHE_MS) {
    if (!inflight) inflight = refresh().finally(() => { inflight = null; });
    // Only block when we have nothing to show yet; otherwise serve the last good numbers.
    if (!cached) await inflight;
  }
  res.set('Cache-Control', 'no-store');
  if (!cached) {
    return res.status(503).json({ available: false, views: null, reach: null, likes: null, comments: null, interactions: null });
  }
  res.json({ available: true, ...cached });
});

module.exports = router;