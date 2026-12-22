import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const pagesDir = path.join(publicDir, 'pages');
const distDir = path.join(root, 'dist');

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

// Copy all HTML pages to dist root so cleanUrls serves /conditions, /team, etc.
fs.cpSync(pagesDir, distDir, { recursive: true });

// Copy mirror images/fonts/SVGs and Framer .mjs site chunks
fs.cpSync(path.join(publicDir, 'mirror'), path.join(distDir, 'mirror'), { recursive: true });
fs.cpSync(path.join(publicDir, 'sites'), path.join(distDir, 'sites'), { recursive: true });

console.log('Static build complete -> dist/');
