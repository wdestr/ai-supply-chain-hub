// Requests every sitemap page, plus every internal link on those pages, from a running site.
const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const queue = ['/', ...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)];
const seen = new Set();
const broken = [];
while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  const res = await fetch(base + path).catch(() => null);
  if (!res?.ok) { broken.push(`${res?.status ?? 'no response'} ${path}`); continue; }
  if (!(res.headers.get('content-type') || '').includes('text/html')) continue;
  for (const m of (await res.text()).matchAll(/href="(\/[^"#?]*)/g))
    if (!m[1].startsWith('/_next/') && !m[1].startsWith('//')) queue.push(m[1]);
}
console.log(`Checked ${seen.size} pages, ${broken.length} broken`);
if (broken.length || seen.size < 50) { console.error(broken.join('\n')); process.exit(1); }
