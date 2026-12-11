import fs from 'node:fs';
import { parseFrontMatter, countWords } from './lib.mjs';
const file = process.argv[2] || 'days/day-012.md';
const t = fs.readFileSync(file, 'utf8');
const { body } = parseFrontMatter(t);
console.log(file, countWords(body));
