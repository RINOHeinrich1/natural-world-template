import http from 'node:http';
import { readFile,stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const base=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.css':'text/css'};
const server=http.createServer(async(req,res)=>{
  let url=decodeURIComponent((req.url||'/').split('?')[0]);
  if(url==='/')url='/preview/index.html';
  const full=path.resolve(base,'.'+url);
  if(!full.startsWith(base+path.sep)){res.writeHead(403).end();return;}
  try{if(!(await stat(full)).isFile())throw new Error('not a file');res.writeHead(200,{'Content-Type':mime[path.extname(full)]||'application/octet-stream'});res.end(await readFile(full));}
  catch{res.writeHead(404).end('Not found');}
});
server.listen(4500,()=>console.log('Natural World — aperçu local http://localhost:4500'));
