import fs from 'node:fs';
import { parseFrontMatter, countWords } from '../scripts/lib.mjs';
const t = fs.readFileSync(new URL('../days/day-012.md', import.meta.url), 'utf8');
const { body } = parseFrontMatter(t);
console.log(countWords(body));
