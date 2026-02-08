import fs from 'fs/promises';
import path from 'path';

const citiesFile = path.resolve(process.cwd(), 'src/data/cities.ts');
const publicDir = path.resolve(process.cwd(), 'public/images');

const queries = {
  'tel-aviv': 'tel aviv marina',
  'london': 'london big ben',
  'new-york': 'new york statue of liberty',
  'tokyo': 'tokyo shibuya',
  'paris': 'paris eiffel tower',
  'sydney': 'sydney opera house',
  'los-angeles': 'los angeles downtown',
  'berlin': 'berlin brandenburg gate',
  'mumbai': 'mumbai gateway of india',
  'sao-paulo': 'sao paulo skyline'
};

async function ensureDir(dir) {
  try {
    await fs.mkdir(dir, { recursive: true });
  } catch (err) {
    // ignore
  }
}

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to download ${url}: ${res.status}`);
  const buffer = await res.arrayBuffer();
  await fs.writeFile(dest, Buffer.from(buffer));
}

async function main() {
  console.log('Reading cities file:', citiesFile);
  const src = await fs.readFile(citiesFile, 'utf8');

  // Simple regex to extract ids
  const re = /\{\s*id:\s*'([^']+)',\s*name:\s*'([^']+)',[\s\S]*?image:\s*'([^']+)'\s*\}/g;
  const items = [];
  let m;
  while ((m = re.exec(src)) !== null) {
    items.push({ id: m[1], name: m[2], image: m[3] });
  }

  if (items.length === 0) {
    console.error('No cities found in', citiesFile);
    process.exit(1);
  }

  await ensureDir(publicDir);

  const downloaded = [];

  for (const it of items) {
    const q = queries[it.id] || it.name;
    const url = `https://source.unsplash.com/1200x800/?${encodeURIComponent(q)}`;
    const dest = path.join(publicDir, `${it.id}.jpg`);
    process.stdout.write(`Downloading ${it.id} -> ${dest} from ${url} ... `);
    try {
      await download(url, dest);
      console.log('OK');
      downloaded.push({ id: it.id, dest: `/images/${it.id}.jpg` });
    } catch (err) {
      console.log('FAILED', err.message);
    }
  }

  if (downloaded.length === 0) {
    console.error('No images downloaded. Aborting update.');
    process.exit(1);
  }

  // Update cities.ts to point to downloaded images
  let newSrc = src;
  for (const d of downloaded) {
    // Replace the image string for that id
    const imgRe = new RegExp(`(id:\s*'${d.id}'[\s\S]*?image:\s*)'[^']*'`, 'g');
    newSrc = newSrc.replace(imgRe, `$1'${d.dest}'`);
  }

  await fs.writeFile(citiesFile, newSrc, 'utf8');
  console.log('\nUpdated', citiesFile, 'to use downloaded images.');
  console.log('Done. Run `npm run dev` to view the app.');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
