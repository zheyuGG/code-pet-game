const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..', '..');
const files = [
  path.join(root, 'src', 'config', 'petDatabase.ts'),
  path.join(root, 'src', 'config', 'animalPets.ts'),
];

const refs = [];

for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  const pattern = /imagePath:\s*['"]\.\/assets\/pets\/([^/]+)\/stage-(\d)\.png['"]/g;
  for (const match of text.matchAll(pattern)) {
    refs.push({ id: match[1], stage: Number(match[2]) });
  }
}

const missing = [];

for (const ref of refs) {
  const assetPath = path.join(root, 'public', 'assets', 'pets', ref.id, `stage-${ref.stage}.png`);
  if (!fs.existsSync(assetPath)) {
    missing.push(`${ref.id}/stage-${ref.stage}.png`);
  }
}

const animalText = fs.readFileSync(path.join(root, 'src', 'config', 'animalPets.ts'), 'utf8');
const animalIds = [...animalText.matchAll(/A\('([^']+)'/g)].map((match) => match[1]);
const dynamicAnimalMissing = [];

for (const id of animalIds) {
  for (let stage = 1; stage <= 4; stage += 1) {
    const assetPath = path.join(root, 'public', 'assets', 'pets', id, `stage-${stage}.png`);
    if (!fs.existsSync(assetPath)) {
      dynamicAnimalMissing.push(`${id}/stage-${stage}.png`);
    }
  }
}

console.log(JSON.stringify({
  refs: refs.length,
  uniquePets: new Set(refs.map((ref) => ref.id)).size,
  missingCount: missing.length,
  missing,
  dynamicAnimalPets: animalIds.length,
  dynamicAnimalMissingCount: dynamicAnimalMissing.length,
  dynamicAnimalMissingPets: [...new Set(dynamicAnimalMissing.map((item) => item.split('/')[0]))],
}, null, 2));
