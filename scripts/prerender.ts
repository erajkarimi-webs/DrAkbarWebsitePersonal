import fs from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App';

const distIndexPath = path.resolve(process.cwd(), 'dist', 'index.html');

if (!fs.existsSync(distIndexPath)) {
  throw new Error('dist/index.html not found. Run "vite build" before prerendering.');
}

const template = fs.readFileSync(distIndexPath, 'utf-8');
const renderedApp = renderToString(createElement(App));

const rootMarker = '<div id="root"></div>';
if (!template.includes(rootMarker)) {
  throw new Error('Expected empty <div id="root"></div> marker in dist/index.html.');
}

const outputHtml = template.replace(rootMarker, `<div id="root">${renderedApp}</div>`);
fs.writeFileSync(distIndexPath, outputHtml, 'utf-8');

console.log(`Pre-rendered static HTML into dist/index.html (${(outputHtml.length / 1024).toFixed(1)} KB).`);
