// npm run licenses. Stops if a package that ships has a licence we have not approved.
import fs from 'node:fs';

const OK = new Set(['MIT', 'ISC', '0BSD', 'Apache-2.0', 'BSD-2-Clause', 'BSD-3-Clause', 'CC0-1.0', 'CC-BY-4.0', 'MIT-0', 'LGPL-3.0-or-later', 'Apache-2.0 AND LGPL-3.0-or-later', 'Apache-2.0 AND LGPL-3.0-or-later AND MIT']);
const bad = Object.entries(JSON.parse(fs.readFileSync('package-lock.json', 'utf8')).packages)
  .filter(([p, d]) => p && !d.dev && !OK.has(d.license)).map(([p, d]) => `${p.replace(/^.*node_modules\//, '')}: ${d.license || 'unknown'}`);
if (bad.length) { console.log('Check these licences:\n' + bad.join('\n')); process.exit(1); }
console.log('All licences are approved.');
