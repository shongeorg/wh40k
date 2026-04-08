import fs from 'node:fs';
import path from 'node:path';

const dataDir = './src/data';
const pagesDir = './src/pages';

// Scan all JSON files in src/data/**/*.json
function getAllJsonFiles(dir) {
  let results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(getAllJsonFiles(fullPath));
    } else if (entry.name.endsWith('.json')) {
      results.push(fullPath);
    }
  }
  return results;
}

// Generate .md files from JSON data
function generatePages() {
  const jsonFiles = getAllJsonFiles(dataDir);

  for (const jsonFile of jsonFiles) {
    const data = JSON.parse(fs.readFileSync(jsonFile, 'utf-8'));

    if (!Array.isArray(data)) continue;

    // Determine output directory from file path
    // src/data/imperium/primarchs.json -> src/pages/primarchs/
    const relativePath = path.relative(dataDir, jsonFile);
    const parts = path.parse(relativePath);
    const outputDir = path.join(pagesDir, parts.dir, parts.name);

    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Generate .md for each entry
    for (const entry of data) {
      if (!entry.slug) continue;

      const mdContent = `---
title: "${entry.name}"
number: "${entry.number}"
legion: "${entry.legion}"
id: ${entry.id}
---

# ${entry.name}

${entry.description || ''}
`;

      const outputPath = path.join(outputDir, `${entry.slug}.md`);
      fs.writeFileSync(outputPath, mdContent, 'utf-8');
      console.log(`  → ${outputPath}`);
    }
  }
}

console.log('Generating pages from data...');
generatePages();
console.log('Done.');
