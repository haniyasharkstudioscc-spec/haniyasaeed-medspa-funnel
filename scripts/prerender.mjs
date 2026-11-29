import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import App from '../src/App.jsx';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const distHtmlPath = path.join(distDir, 'index.html');
const rootHtmlPath = path.join(rootDir, 'index.html');
const assetsDir = path.join(distDir, 'assets');

try {
  console.log('Rendering App to static HTML...');
  const rawAppHtml = ReactDOMServer.renderToString(React.createElement(App));
  
  // 1. Update root index.html
  if (fs.existsSync(rootHtmlPath)) {
    let rootHtml = fs.readFileSync(rootHtmlPath, 'utf8');
    rootHtml = rootHtml.replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${rawAppHtml}</div>`);
    fs.writeFileSync(rootHtmlPath, rootHtml, 'utf8');
    console.log('Successfully pre-rendered App into root index.html!');
  }

  // 2. Update dist/index.html with mapped hashed assets
  if (fs.existsSync(distHtmlPath) && fs.existsSync(assetsDir)) {
    let distAppHtml = rawAppHtml;
    const assetFiles = fs.readdirSync(assetsDir);
    
    // Find bundled video and image
    const videoFile = assetFiles.find(f => f.startsWith('luxury-med-spa-interior') && f.endsWith('.mp4'));
    const photoFile = assetFiles.find(f => f.startsWith('my-pic') && (f.endsWith('.jpeg') || f.endsWith('.jpg')));
    
    if (videoFile) {
      distAppHtml = distAppHtml.replace(/\/src\/assets\/luxury-med-spa-interior\.mp4/g, `./assets/${videoFile}`);
    }
    if (photoFile) {
      distAppHtml = distAppHtml.replace(/\/src\/assets\/my-pic\.jpeg/g, `./assets/${photoFile}`);
    }
    
    let html = fs.readFileSync(distHtmlPath, 'utf8');
    html = html.replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${distAppHtml}</div>`);
    fs.writeFileSync(distHtmlPath, html, 'utf8');
    console.log('Successfully pre-rendered App into dist/index.html with mapped assets! Total HTML size:', html.length);
  } else {
    console.error('dist/index.html or dist/assets does not exist.');
  }
} catch (err) {
  console.error('Prerender error:', err);
  process.exit(1);
}
