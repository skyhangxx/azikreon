const http = require('http');
const fs = require('fs');
const path = require('path');
const root = path.resolve(process.argv[2] || '.');
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.ico':'image/x-icon','.woff2':'font/woff2'};
http.createServer((req,res)=>{ let pathname; try { pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname); } catch { res.writeHead(400); return res.end('Bad request'); } let file=path.resolve(root,'.'+pathname); if (!file.startsWith(root+path.sep) && file!==root) { res.writeHead(403); return res.end('Forbidden'); } fs.stat(file,(err,st)=>{ if(err||!st.isFile()) file=path.join(root,'index.html'); fs.readFile(file,(e,data)=>{ if(e){res.writeHead(404);return res.end('Not found')} res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(data); }); }); }).listen(8000,'127.0.0.1',()=>console.log('Preview at http://127.0.0.1:8000'));
