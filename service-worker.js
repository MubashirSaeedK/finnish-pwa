'use strict';

importScripts('clips.js');

const PREFIX = 'tala-yki-' + self.registration.scope + '-';
const CACHE = PREFIX + 'v6';
const AUDIO_CACHE = 'tala-audio-' + self.registration.scope;
const ASSETS = ['./', 'index.html', 'fraser.html', 'app.js', 'tasks.js', 'styles.css',
  'art.js', 'topic-art.js', 'clips.js', 'player.js', 'manifest.webmanifest', 'icons/icon-192.png',
  'icons/icon-512.png', 'icons/icon-maskable-512.png'];
const paths = new Set(ASSETS.map(file => new URL(file, self.registration.scope).href));
const clips = new Set(Object.values(CLIPS).flat().filter(Boolean)
  .map(file => new URL(file, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll(ASSETS.map(file => new Request(file, {cache: 'reload'}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if ((key.startsWith(PREFIX) && key !== CACHE) || /^suomi200-v\d+$/.test(key)) {
        await caches.delete(key);
      }
    }
    await self.clients.claim();
  })());
});

// Store complete sentence clips. Safari may first ask for just bytes 0-1,
// and Cache Storage cannot store a partial (206) response.
async function serveClip(url, range) {
  const cache = await caches.open(AUDIO_CACHE).catch(() => null);
  let clip = cache && await cache.match(url).catch(() => null);
  if (clip?.status !== 200) {
    try {
      clip = await fetch(url, {mode: 'same-origin'});
    } catch {
      return new Response(null, {status: 503});
    }
    if (clip.status !== 200) return clip;
    // Some static hosts answer a missing file with their HTML landing page.
    if (clip.headers.get('Content-Type')?.startsWith('text/html') ||
        clip.headers.get('Content-Length') === '0') return new Response(null, {status: 404});
    if (cache) await cache.put(url, clip.clone()).catch(() => {});
  }
  if (!range) return clip;

  const parts = /^bytes=(\d*)-(\d*)$/i.exec(range.trim());
  if (!parts || (!parts[1] && !parts[2])) return clip;
  const data = await clip.arrayBuffer();
  const size = data.byteLength;
  const start = parts[1] ? Number(parts[1]) : Math.max(0, size - Number(parts[2]));
  const end = parts[1] && parts[2] ? Math.min(size - 1, Number(parts[2])) : size - 1;
  if (start > end || start >= size) {
    return new Response(null, {status: 416, headers: {'Content-Range': 'bytes */' + size}});
  }
  return new Response(data.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': 'audio/mpeg',
      'Accept-Ranges': 'bytes',
      'Content-Length': String(end - start + 1),
      'Content-Range': 'bytes ' + start + '-' + end + '/' + size
    }
  });
}

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  if (clips.has(url.href)) {
    event.respondWith(serveClip(url.href, event.request.headers.get('Range')));
    return;
  }
  if (!paths.has(url.href)) return;
  event.respondWith(caches.open(CACHE).then(async cache =>
    (await cache.match(url.href)) || fetch(event.request)));
});
