import http from 'node:http';
import path from 'node:path';
import { createReadStream, watch } from 'node:fs';
import { stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { networkInterfaces } from 'node:os';
import { execFile } from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dist=path.join(root,'dist');
const port=Number(process.env.PORT || 4173);
const host=process.env.HOST || '0.0.0.0';
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.pdf':'application/pdf','.woff2':'font/woff2','.json':'application/json'};
const clients=new Set(); let version=Date.now().toString();
const server=http.createServer(async(req,res)=>{
  try {
    const url=new URL(req.url,'http://localhost');
    if(url.pathname==='/__events'){
      res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache','Connection':'keep-alive'});
      res.write(`data: ${version}\n\n`);clients.add(res);req.on('close',()=>clients.delete(res));return;
    }
    if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{'Allow':'GET, HEAD'});res.end();return;}
    const pathname=decodeURIComponent(url.pathname);
    const file=path.resolve(dist,'.'+(pathname.endsWith('/')?pathname+'index.html':pathname));
    if(!file.startsWith(dist+path.sep)){res.writeHead(403);res.end('Forbidden');return;}
    const info=await stat(file);
    if(!info.isFile()) throw new Error('Not found');
    const headers={'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','Accept-Ranges':'bytes'};
    const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
    let start=0,end=info.size-1,status=200;
    if(range){start=Number(range[1]);end=range[2]?Math.min(Number(range[2]),end):end;if(start>end||start>=info.size){res.writeHead(416,{'Content-Range':`bytes */${info.size}`});res.end();return;}status=206;headers['Content-Range']=`bytes ${start}-${end}/${info.size}`;}
    headers['Content-Length']=end-start+1;res.writeHead(status,headers);
    if(req.method==='HEAD'){res.end();return;}
    const stream=createReadStream(file,{start,end});stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy());stream.pipe(res);
  }catch{res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end('<h1>Page not found</h1><p><a href="/">Return to Haarvi’s portfolio</a></p>');}
});
server.listen(port,host,()=>{
  console.log(`Local: http://localhost:${port}`);
  for(const list of Object.values(networkInterfaces()))for(const iface of list||[])if(iface.family==='IPv4'&&!iface.internal)console.log(`Network: http://${iface.address}:${port}`);
  console.log('Watching src/ and public/. Press Ctrl+C to stop.');
});
server.on('error',error=>{console.error(error.message);process.exitCode=1;});
let pending;let building=false;let rebuildAgain=false;
function rebuild(){if(building){rebuildAgain=true;return;}building=true;execFile(process.execPath,[path.join(root,'scripts','build.mjs')],{cwd:root},(error,stdout,stderr)=>{building=false;if(error)console.error(stderr||error.message);else{console.log(stdout.trim());version=Date.now().toString();for(const client of clients)client.write(`data: ${version}\n\n`);}if(rebuildAgain){rebuildAgain=false;rebuild();}});}
for(const dir of ['src','public'])watch(path.join(root,dir),{recursive:true},()=>{clearTimeout(pending);pending=setTimeout(rebuild,200);});
