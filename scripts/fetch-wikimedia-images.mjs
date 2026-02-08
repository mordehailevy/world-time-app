import fs from 'fs/promises';
import path from 'path';
let sharp = null;
try {
  // optional dependency - if not installed we still download files without resizing
  // (useful if the environment lacks build tools)
  // eslint-disable-next-line global-require
  sharp = await import('sharp').then(m => m.default || m);
} catch (err) {
  console.warn('sharp not available - images will be downloaded without resizing');
}

const publicDir = path.resolve(process.cwd(), 'public/images');

const MAP = {
  'tel-aviv': 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Tel_Aviv_Skyline_02.jpg',
  'tokyo': 'https://upload.wikimedia.org/wikipedia/commons/2/20/201010-TokyoTower-illuminated-fromWTC.jpg',
  'sydney': 'https://upload.wikimedia.org/wikipedia/commons/0/0f/AUS_NSW_Opera_House_DSC05118.jpg',
  'los-angeles': 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Los_Angeles_skyline_2022.jpg',
  'sao-paulo': 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Avenida_23_de_Maio_%28S%C3%A3o_Paulo_City%29.jpg',
  'mumbai': 'https://upload.wikimedia.org/wikipedia/commons/a/ac/3_December_2008_Gateway_protest_march_5.jpg'
};

async function ensureDir(dir) {
  try { await fs.mkdir(dir, { recursive: true }); } catch (e) { }
}

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(dest, buffer);
}

async function main() {
  await ensureDir(publicDir);
  const downloaded = [];

  for (const [id, url] of Object.entries(MAP)) {
    const jpgDest = path.join(publicDir, `${id}.jpg`);
    const webpDest = path.join(publicDir, `${id}.webp`);
    process.stdout.write(`Fetching ${id} from ${url} ... `);
    try {
      await download(url, jpgDest);
      if (sharp) {
        // Resize to max width 2000 and re-encode to keep weight reasonable
        await sharp(jpgDest).resize({ width: 2000, withoutEnlargement: true }).jpeg({ quality: 85 }).toFile(jpgDest + '.tmp');
        await fs.rename(jpgDest + '.tmp', jpgDest);
        await sharp(jpgDest).webp({ quality: 80 }).toFile(webpDest);
      } else {
        // attempt to create .webp with system cwebp if available
        // ignore errors - webp is optional
        try {
          const { execSync } = await import('child_process');
          execSync(`which cwebp`);
          execSync(`cwebp -q 80 ${jpgDest} -o ${webpDest}`);
        } catch (e) {
          // no optimizer available
        }
      }
      console.log('OK');
      downloaded.push({ id, jpg: `/images/${id}.jpg`, webp: `/images/${id}.webp`, source: url });
    } catch (err) {
      console.log('FAILED', err.message);
    }
  }

  if (downloaded.length === 0) {
    console.error('No images downloaded.');
    process.exit(1);
  }

  // Update src/data/cities.ts to point to local images and include remoteImage for attribution
  const citiesFile = path.resolve(process.cwd(), 'src/data/cities.ts');
  let src = await fs.readFile(citiesFile, 'utf8');

  for (const d of downloaded) {
    // replace image: '...' to local jpg and set remoteImage to source URL
    const imgRe = new RegExp(`(id:\s*'${d.id}'[\s\S]*?)(image:\s*)'[^']*'`, 'g');
    src = src.replace(imgRe, `$1$2'${d.jpg}', remoteImage: '${d.source}'`);
  }

  await fs.writeFile(citiesFile, src, 'utf8');
  console.log('Updated src/data/cities.ts with downloaded images.');
  console.log('Done.');
}

main().catch(err => { console.error(err); process.exit(1); });
