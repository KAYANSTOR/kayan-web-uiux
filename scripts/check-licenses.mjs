import { readFile } from 'node:fs/promises';
const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url)));
const notices = await readFile(new URL('../licenses/THIRD-PARTY-NOTICES.md', import.meta.url), 'utf8');
const all = {...pkg.dependencies, ...pkg.devDependencies};
const missing = Object.keys(all).filter(name => !notices.toLowerCase().includes(name.split('/').pop().toLowerCase().replace(/-/g, '')) && !notices.toLowerCase().includes(name.toLowerCase()));
if (missing.length) { console.error('Unlisted packages:', missing.join(', ')); process.exit(1); }
console.log(`License notice covers ${Object.keys(all).length} declared packages.`);
