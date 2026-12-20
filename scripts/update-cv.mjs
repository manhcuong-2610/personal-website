import { readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { profile } from '../src/data/site.ts';
const cv = profile.links.cv;
if (!cv) process.exit(0);
const file = new URL(`../public/${cv}`, import.meta.url);
const target = new URL('../src/data/cv.json', import.meta.url);
if (existsSync(file)) {
  const sha256 = createHash('sha256').update(readFileSync(file)).digest('hex');
  const previous = existsSync(target) ? JSON.parse(readFileSync(target, 'utf8')) : null;
  if (previous?.sha256 !== sha256 || previous?.file !== cv) {
    const date = previous ? new Date() : statSync(file).birthtime;
    const updated = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Dublin', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
    writeFileSync(target, JSON.stringify({ file: cv, updated, sha256 }, null, 2) + '\n');
  }
}
else { throw new Error(`CV file not found: public/${cv}`); }
