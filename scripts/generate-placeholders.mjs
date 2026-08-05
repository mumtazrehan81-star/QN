/**
 * Generates the project's placeholder imagery.
 *
 * Every asset is drawn as an SVG composition of Islamic geometry, rasterised to
 * an optimised JPEG with sharp, and paired with a tiny base64 LQIP that is
 * written to `lib/blur-data.ts` for `next/image`'s blur placeholder.
 *
 * Run with:  npm run generate:images
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_DIR = join(ROOT, 'public');

/** Brand-consistent gradient pairs, cycled so neighbouring cards differ. */
const PALETTES = [
  ['#184f3e', '#349a72'],
  ['#1b634b', '#59b58e'],
  ['#0a251e', '#217c5c'],
  ['#6a3b1a', '#e5b13c'],
  ['#154134', '#8ed1b1'],
  ['#7c471c', '#d99a24'],
  ['#217c5c', '#bbe5cf'],
  ['#08110e', '#3fae82'],
];

/** Simple deterministic hash so a given filename always renders identically. */
function hash(text) {
  let value = 0;
  for (let i = 0; i < text.length; i += 1) {
    value = (value * 31 + text.charCodeAt(i)) >>> 0;
  }
  return value;
}

function buildSvg({ width, height, seed }) {
  const n = hash(seed);
  const [from, to] = PALETTES[n % PALETTES.length];
  const angle = n % 90;
  const tile = 56 + (n % 5) * 14;
  const medallionR = Math.min(width, height) * (0.2 + ((n >> 3) % 4) * 0.035);
  const cx = width * (0.32 + ((n >> 5) % 5) * 0.09);
  const cy = height * (0.34 + ((n >> 7) % 4) * 0.1);

  // An eight-point star (Khatim): 16 vertices alternating outer/inner radius.
  const star = (r, inner = 0.55) => {
    const pts = [];
    for (let i = 0; i < 16; i += 1) {
      const a = (Math.PI / 8) * i - Math.PI / 2;
      const radius = i % 2 === 0 ? r : r * inner;
      pts.push(`${(Math.cos(a) * radius).toFixed(2)},${(Math.sin(a) * radius).toFixed(2)}`);
    }
    return pts.join(' ');
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1" gradientTransform="rotate(${angle} 0.5 0.5)">
      <stop offset="0%" stop-color="${from}"/>
      <stop offset="100%" stop-color="${to}"/>
    </linearGradient>
    <radialGradient id="glow" cx="${(cx / width).toFixed(3)}" cy="${(cy / height).toFixed(3)}" r="0.75">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <pattern id="lattice" width="${tile}" height="${tile}" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1.1">
        <path d="M${tile / 2} 1 L${tile - 1} ${tile / 2} L${tile / 2} ${tile - 1} L1 ${tile / 2} Z"/>
        <rect x="${tile * 0.18}" y="${tile * 0.18}" width="${tile * 0.64}" height="${tile * 0.64}"/>
      </g>
    </pattern>
  </defs>

  <rect width="${width}" height="${height}" fill="url(#bg)"/>
  <rect width="${width}" height="${height}" fill="url(#lattice)"/>
  <rect width="${width}" height="${height}" fill="url(#glow)"/>

  <g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)})" fill="none" stroke="#ffffff">
    <polygon points="${star(medallionR)}" stroke-opacity="0.55" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="${star(medallionR * 0.68, 0.72)}" stroke-opacity="0.34" stroke-width="1.4" transform="rotate(11.25)"/>
    <rect x="${(-medallionR * 0.44).toFixed(1)}" y="${(-medallionR * 0.44).toFixed(1)}" width="${(medallionR * 0.88).toFixed(1)}" height="${(medallionR * 0.88).toFixed(1)}" stroke-opacity="0.3" stroke-width="1.2" transform="rotate(45)"/>
    <circle r="${(medallionR * 0.34).toFixed(1)}" stroke-opacity="0.4" stroke-width="1.4"/>
    <circle r="${(medallionR * 1.3).toFixed(1)}" stroke-opacity="0.16" stroke-width="1"/>
    <circle r="${(medallionR * 1.55).toFixed(1)}" stroke-opacity="0.1" stroke-width="1"/>
  </g>

  <rect width="${width}" height="${height}" fill="#000000" opacity="0.06"/>
</svg>`;
}

async function render({ file, width, height }) {
  const target = join(PUBLIC_DIR, file);
  await mkdir(dirname(target), { recursive: true });

  const svg = Buffer.from(buildSvg({ width, height, seed: file }));

  await sharp(svg).jpeg({ quality: 82, progressive: true, mozjpeg: true }).toFile(target);

  // Low-quality image placeholder for next/image blur-up.
  const lqip = await sharp(svg).resize(20).jpeg({ quality: 42 }).toBuffer();
  return [`/${file}`, `data:image/jpeg;base64,${lqip.toString('base64')}`];
}

const COURSES = [
  'noorani-qaida',
  'quran-recitation',
  'tajweed-mastery',
  'quran-memorisation',
  'islamic-studies',
  'quran-for-kids',
];

const TEACHERS = [
  'abdullah-rahman',
  'maryam-siddiqui',
  'yusuf-hassan',
  'aisha-noor',
  'ibrahim-malik',
  'fatima-zahra',
  'usman-farooq',
  'khadija-amin',
];

const BLOG = [
  'adult-beginner',
  'tajweed-rules',
  'children-quran',
  'hifz-routine',
  'choosing-academy',
  'daily-habit',
];

const TARGETS = [
  ...COURSES.map((slug) => ({ file: `images/courses/${slug}.jpg`, width: 1000, height: 750 })),
  ...TEACHERS.map((slug) => ({ file: `images/teachers/${slug}.jpg`, width: 800, height: 800 })),
  ...BLOG.map((slug) => ({ file: `images/blog/${slug}.jpg`, width: 1200, height: 800 })),
  { file: 'images/hero/hero-lesson.jpg', width: 1200, height: 1400 },
  { file: 'images/hero/hero-teacher.jpg', width: 800, height: 800 },
  { file: 'images/about/about-story.jpg', width: 1200, height: 900 },
  { file: 'images/about/about-mission.jpg', width: 1000, height: 1000 },
  { file: 'images/contact/map.jpg', width: 1400, height: 900 },
  { file: 'images/og/default.jpg', width: 1200, height: 630 },
  { file: 'images/og/logo.jpg', width: 512, height: 512 },
];

const entries = [];
for (const target of TARGETS) {
  entries.push(await render(target));
  process.stdout.write(`✓ ${target.file}\n`);
}

const banner = `/**
 * AUTO-GENERATED by scripts/generate-placeholders.mjs — do not edit by hand.
 *
 * Base64 LQIPs powering next/image's blur-up placeholder. Keeping them in a map
 * (rather than importing every asset statically) lets image paths stay as data.
 */
export const blurData: Record<string, string> = {
${entries.map(([key, value]) => `  '${key}': '${value}',`).join('\n')}
};

/** Returns the LQIP for a path, or undefined when the asset is unknown. */
export function getBlurDataURL(src: string): string | undefined {
  return blurData[src];
}
`;

await writeFile(join(ROOT, 'lib', 'blur-data.ts'), banner, 'utf8');
process.stdout.write(`\nWrote ${entries.length} images and lib/blur-data.ts\n`);
