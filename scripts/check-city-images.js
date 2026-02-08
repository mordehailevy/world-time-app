import fs from 'fs';
import path from 'path';

const fetchFn = globalThis.fetch;

async function main() {
  const file = path.resolve(process.cwd(), 'src/data/cities.ts');
  const src = fs.readFileSync(file, 'utf8');

  // Simple regex to extract id, name and image url
  const re = /\{\s*id:\s*'([^']+)',\s*name:\s*'([^']+)',[\s\S]*?image:\s*'([^']+)'\s*\}/g;
  const items = [];
  let m;
  while ((m = re.exec(src)) !== null) {
    items.push({ id: m[1], name: m[2], url: m[3] });
  }

  if (items.length === 0) {
    console.error('No city entries found.');
    process.exit(2);
  }

  console.log(`Found ${items.length} cities. Verifying image URLs...\n`);

  const results = [];

  for (const it of items) {
    process.stdout.write(`Checking ${it.id} (${it.name}) -> ${it.url} ... `);
    try {
      let res = null;
      // Try HEAD first (may not be supported)
      try {
        res = await fetchFn(it.url, { method: 'HEAD', redirect: 'follow' });
      } catch (err) {
        // ignore
      }

      if (!res || !res.ok || !res.headers.get('content-type')) {
        // fallback to GET
        res = await fetchFn(it.url, { method: 'GET', redirect: 'follow' });
      }

      const ok = res && res.ok;
      const ctype = res && res.headers ? res.headers.get('content-type') : null;
      const isImage = ctype && ctype.startsWith('image');

      if (ok && isImage) {
        console.log('OK', `(${ctype})`);
        results.push({ ...it, ok: true, status: res.status, contentType: ctype });
      } else {
        console.log('FAIL', `status=${res ? res.status : 'no-res'} ctype=${ctype}`);
        results.push({ ...it, ok: false, status: res ? res.status : null, contentType: ctype });
      }
    } catch (err) {
      console.log('ERROR', err.message);
      results.push({ ...it, ok: false, error: err.message });
    }
  }

  console.log('\nSummary:\n');
  const okCount = results.filter(r => r.ok).length;
  console.log(`${okCount} / ${results.length} images OK\n`);
  for (const r of results) {
    if (!r.ok) {
      console.log(`- ${r.id} (${r.name}): FAILED -> status=${r.status} content-type=${r.contentType} ${r.error ? ' error=' + r.error : ''}`);
    }
  }

  // Exit code 0 even if some fail; we just report
  process.exit(0);
}

main();
