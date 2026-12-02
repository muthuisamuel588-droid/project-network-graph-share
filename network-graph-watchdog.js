'use strict';
const {exec}=require('child_process');
const PORT=process.env.PORT||5000;
const probe=require('http');
function alive(){
  return new Promise(r=>{
    const req=probe.get('http://127.0.0.1:'+PORT+'/',()=>{req.destroy();r(true);});
    req.on('error',()=>r(false));
    req.setTimeout(1500,()=>{req.destroy();r(false);});
  });
}
async function tick(){ const ok=await alive(); if(!ok){ console.log('graph server down — restarting'); exec('start /b node "'+__dirname+'\network-graph-server.js"',{cwd:__dirname}); } }
setInterval(tick,8000); tick();