'use strict';
const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=__dirname, PORT=process.env.PORT||5000;
const MIME={'.html':'text/html; charset=utf-8','.htm':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.css':'text/css; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.ico':'image/x-icon','.md':'text/plain; charset=utf-8'};
const server=http.createServer((req,res)=>{
  const method=req.method==='HEAD'?'HEAD':'GET';
  let u=(req.url||'/').split('?')[0];
  try{u=decodeURIComponent(u);}catch(e){}
  if(u==='/')u='/project-network-graph-force.html';
  const p=path.normalize(path.join(ROOT,u));
  if(p!==ROOT&&p.indexOf(ROOT+path.sep)!==0){res.writeHead(403,{'content-type':'text/plain'});return res.end('forbidden');}
  if(!fs.existsSync(p)||fs.statSync(p).isDirectory()){res.writeHead(404,{'content-type':'text/plain'});return res.end('404');}
  const ext=path.extname(p).toLowerCase();
  res.writeHead(200,{
    'content-type':MIME[ext]||'application/octet-stream',
    'cache-control':'no-store',
    'x-content-type-options':'nosniff'
  });
  if(method==='HEAD')return res.end();
  const rs=fs.createReadStream(p);
  rs.on('error',()=>{ try{res.destroy();}catch(e){} });
  res.on('error',()=>{ try{rs.destroy();}catch(e){} });
  rs.pipe(res);
});
// A dropped/garbled client connection must never take the server down.
server.on('clientError',(err,socket)=>{ try{ if(socket.writable) socket.end('HTTP/1.1 400 Bad Request\r\n\r\n'); else socket.destroy(); }catch(e){ try{socket.destroy();}catch(e2){} } });
server.on('error',(err)=>{ console.error('server error:',err&&err.message); });
server.listen(PORT,'127.0.0.1',()=>console.log('project network graph on http://127.0.0.1:'+PORT));
