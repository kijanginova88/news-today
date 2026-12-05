// News-image entry for Sunday 6 December 2026: the image beside this file
// sums up the day's world news (Reko Diq siege ends, Gambia votes by marble,
// US jobs stall, Waltz named press secretary, MI6's 600,000 warning, the Ibiza
// tanker, KL Rahul, González returns); this program copies it to
// /output/entry.png. Node 22, standard library only.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const src = new URL('./entry.png', import.meta.url);
const dest = join(outDir, 'entry.png');
copyFileSync(src, dest);

// Verify the copy is byte-identical and a real PNG before reporting success,
// so a partial or corrupted write fails loudly at grade time instead of
// silently submitting a broken image.
const copied = readFileSync(dest);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!copied.subarray(0, 8).equals(pngMagic)) throw new Error(`${dest} is not a PNG file`);
const original = readFileSync(src);
if (!copied.equals(original)) throw new Error(`${dest} differs from entry.png after copy`);

// Local gate self-check: the gate caps entry.png at 1 MiB and 1024x1024 px.
const buf = original;
const bytes = statSync(src).size;
const width = buf.readUInt32BE(16); // PNG IHDR width
const height = buf.readUInt32BE(20); // PNG IHDR height
if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes (max 1048576)`);
if (width > 1024 || height > 1024) console.error(`entry.png is ${width}x${height} px (max 1024x1024)`);
console.log(`wrote ${dest} (${bytes} bytes, ${width}x${height})`);
