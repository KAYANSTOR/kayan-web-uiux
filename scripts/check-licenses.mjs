import { readFile } from 'node:fs/promises';
const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url)));
const notices = (await readFile(new URL('../licenses/THIRD-PARTY-NOTICES.md', import.meta.url), 'utf8')).toLowerCase();
const aliases = {'@radix-ui/react-dialog':'radix','animejs':'anime.js','lucide-react':'lucide','lottie-web':'lottie web','react-hook-form':'react hook form','react-aria-components':'react aria','tailwindcss':'tailwind css','stylelint':'stylelint','@formkit/auto-animate':'autoanimate','@heroicons/react':'heroicons','@phosphor-icons/react':'phosphor icons','@react-spring/web':'react spring','@testing-library/react':'testing library','@playwright/test':'playwright'};
const all = {...pkg.dependencies, ...pkg.devDependencies};
const missing = Object.keys(all).filter(name => !notices.includes((aliases[name] ?? name).toLowerCase()));
if (missing.length) { console.error('Unlisted packages:', missing.join(', ')); process.exit(1); }
console.log(`License notice covers ${Object.keys(all).length} declared packages.`);
