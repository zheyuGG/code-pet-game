const fs = require('fs');
const path = require('path');

const root = process.cwd();
const file = path.join(root, 'src', 'config', 'animalPets.ts');
const text = fs.readFileSync(file, 'utf8');

const missing = new Set([
  ...Array.from({ length: 38 }, (_, i) => `a_${String(i + 13).padStart(3, '0')}`),
  ...Array.from({ length: 20 }, (_, i) => `a_${String(i + 81).padStart(3, '0')}`),
]);

const matches = [...text.matchAll(/^  A\('a_\d{3}'/gm)];
if (matches.length !== 100) {
  throw new Error(`Expected 100 animal entries, found ${matches.length}`);
}

let out = text.slice(0, matches[0].index);
for (let i = 0; i < matches.length; i += 1) {
  const start = matches[i].index;
  const end = i + 1 < matches.length ? matches[i + 1].index : text.indexOf('\n];', start);
  if (end < 0) throw new Error('Could not find array end');
  const chunk = text.slice(start, end);
  const id = chunk.match(/A\('(a_\d{3})'/)[1];
  if (!missing.has(id)) out += chunk;
}
out += text.slice(text.indexOf('\n];', matches[matches.length - 1].index));

fs.writeFileSync(file, out, 'utf8');
console.log(`Removed ${missing.size} missing animal pet entries`);
