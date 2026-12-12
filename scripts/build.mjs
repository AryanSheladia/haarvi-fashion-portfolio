import { mkdir, copyFile, writeFile, readdir, unlink } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { renderHome, renderProject } from '../src/render.mjs';
import { projects } from '../src/content.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dist=path.join(root,'dist');
await mkdir(path.join(dist,'projects'),{recursive:true});
await mkdir(path.join(dist,'assets','vendor'),{recursive:true});
await mkdir(path.join(dist,'assets','fonts'),{recursive:true});
const pages=[['index.html',renderHome()],...projects.map(p=>['projects/'+p.slug+'.html',renderProject(p)])];
const assets=new Set(['favicon.svg']);
const oldPageImages=new Set(['melted-research','melted-moodboard','melted-sketches','melted-illustration','patiala-moodboard','patiala-sketches','patiala-illustration','colour-research','colour-concept','colour-sketches','colour-illustration','britpop-moodboard','biomaterial-research','biomaterial-experiments','sacred-research','sacred-moodboard','sacred-sketches','sacred-illustration','biomaterial-details','sacred-final']);
for(const [file,html] of pages){
  if(/\.pdf\b|<(?:iframe|embed|object)\b/i.test(html)) throw new Error(`Unexpected document embed or PDF link in ${file}`);
  for(const match of html.matchAll(/assets\/([a-z0-9-]+\.webp)/g)){
    if(oldPageImages.has(match[1].replace(/\.webp$/,''))) throw new Error(`Legacy slide image in ${file}: ${match[1]}`);
    assets.add(match[1]);
  }
}
// Prune only generated, top-level asset files. Source assets and subdirectories remain intact.
const assetDir=path.resolve(dist,'assets');
if(path.dirname(assetDir)!==dist) throw new Error('Asset directory is outside the build output');
for(const entry of await readdir(assetDir,{withFileTypes:true})){
  if(entry.isFile()&&!assets.has(entry.name)) await unlink(path.join(assetDir,entry.name));
}
for(const file of assets) await copyFile(path.join(root,'public','assets',file),path.join(assetDir,file));
for (const file of ['styles.css','stories.css','app.js']) await copyFile(path.join(root,'src',file),path.join(dist,file));
for (const file of ['gsap.min.js','ScrollTrigger.min.js']) await copyFile(path.join(root,'node_modules','gsap','dist',file),path.join(dist,'assets','vendor',file));
await copyFile(path.join(root,'node_modules','lenis','dist','lenis.min.js'),path.join(dist,'assets','vendor','lenis.min.js'));
for (const file of ['cormorant-garamond-latin-400-normal.woff2','cormorant-garamond-latin-400-italic.woff2','cormorant-garamond-latin-500-normal.woff2']) await copyFile(path.join(root,'node_modules','@fontsource','cormorant-garamond','files',file),path.join(dist,'assets','fonts',file));
await copyFile(path.join(root,'node_modules','@fontsource-variable','manrope','files','manrope-latin-wght-normal.woff2'),path.join(dist,'assets','fonts','manrope-latin-wght-normal.woff2'));
for(const [file,html] of pages) await writeFile(path.join(dist,file),html);
console.log(`Built home + ${projects.length} project pages with ${assets.size} curated assets. No PDF or slide exports shipped.`);
