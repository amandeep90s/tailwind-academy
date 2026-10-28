/**
 * Generates mock/db.json for json-server from the typed curriculum in src/data.
 * Run with `npm run mock:db` (Node >= 22.18 strips TypeScript types natively).
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { challenges } from '../src/data/challenges.ts';
import { componentExamples } from '../src/data/components.ts';
import { learningPaths, lessons } from '../src/data/lessons/index.ts';
import { projects } from '../src/data/projects.ts';
import { utilities } from '../src/data/utilities.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'mock', 'db.json');

const db = {
  lessons,
  paths: learningPaths,
  challenges,
  projects,
  components: componentExamples,
  utilities: utilities.map((u) => ({ id: u.className, ...u })),
};

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(db, null, 2));

const counts = Object.entries(db)
  .map(([key, value]) => `${key}: ${value.length}`)
  .join(', ');
console.log(`Wrote ${out} (${counts})`);
